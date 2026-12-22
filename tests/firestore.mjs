// Only run against the local emulator. No credentials or real user data.
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing'
import {readFileSync} from 'node:fs'
import {Bytes,getDoc,getDocs,collection,setDoc,deleteDoc,doc} from 'firebase/firestore'
if(!process.env.FIRESTORE_EMULATOR_HOST)throw Error('Missing Firestore emulator')
const env=await initializeTestEnvironment({projectId:'demo-an-mam-xanh',firestore:{rules:readFileSync('firestore.rules','utf8')}})
const client=(id,provider='google.com')=>env.authenticatedContext(id,{email_verified:true,firebase:{sign_in_provider:provider}}).firestore()
try{
  const a=client('alice')
  const root='members/alice',part=root+'/parts/0'
  const body={content:Bytes.fromUint8Array(new TextEncoder().encode('mầm'))}
  await assertSucceeds(getDoc(doc(a,root)))
  await assertSucceeds(setDoc(doc(a,root),{count:1,revision:1}))
  await assertSucceeds(setDoc(doc(a,part),body))
  await assertSucceeds(getDoc(doc(a,part)))
  await assertFails(setDoc(doc(a,root),{count:1,revision:1}))
  await assertFails(getDocs(collection(a,'members')))
  await assertFails(setDoc(doc(a,part),{content:'not bytes'}))
  for(const db of [env.unauthenticatedContext().firestore(),client('bob'),client('alice','password')]){
    await assertFails(getDoc(doc(db,root)))
    await assertFails(getDoc(doc(db,part)))
    await assertFails(setDoc(doc(db,root),{count:1,revision:2}))
    await assertFails(setDoc(doc(db,part),body))
    await assertFails(deleteDoc(doc(db,part)))
  }
  console.log('PASS owner access, revision checks, unauthenticated, cross-account and non-Google denials')
}finally{await env.cleanup()}
