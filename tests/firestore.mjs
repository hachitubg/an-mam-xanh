// Only run against the local emulator. No credentials or real user data.
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import * as api from 'firebase/firestore'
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
  const source=readFileSync('src/account.js','utf8')
  const openVault=Function('return '+source.slice(source.indexOf('async function openVault('),source.indexOf('function requireAccount(')))()
  const device1=await openVault(api,client('carol'),'carol')
  const peer=client('carol')
  const device2=await openVault(api,peer,'carol')
  const observe=new Promise((resolve,reject)=>{
    const timeout=setTimeout(()=>{stop();reject(Error('no remote update'))},15000)
    const stop=api.onSnapshot(doc(peer,'members/carol'),{includeMetadataChanges:true},snap=>{
      if(!snap.metadata.fromCache&&!snap.metadata.hasPendingWrites&&snap.data()?.revision===1){
        stop();clearTimeout(timeout);resolve()
      }
    },reject)
  })
  const journal=JSON.stringify({notes:['🌱'.repeat(160000)],done:[0,1,39]})
  await device1.write(journal)
  await observe
  console.log('PASS live update on second device')
  const reopened=await openVault(api,client('carol'),'carol')
  assert.equal(reopened.raw,journal)
  await assert.rejects(device2.write(journal),/conflict/)
  await reopened.write('{"notes":[],"done":[]}')
  assert.equal((await getDoc(doc(client('carol'),'members/carol/parts/1'))).exists(),false)
  await assertFails(openVault(api,client('bob'),'carol'))
  console.log('PASS multi-document transactions, conflicts, deletion and second-device reload')
  console.log('PASS owner access, revision checks, unauthenticated, cross-account and non-Google denials')
}finally{await env.cleanup()}
