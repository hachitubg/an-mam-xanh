function dayKey(now = new Date()){
  return [now.getFullYear(),now.getMonth()+1,now.getDate()].join('-')
}
function complete(state, exercise, now = new Date()) {
  const key = dayKey(now)
  state.done.push(exercise)
  state.days = [...new Set([...(state.days || []), key])]
  return key
}

function record(id,seconds=0){
  if(!account)return
  const now=new Date(),date=complete(d,id,now)
  d.events.push({date,id,seconds:Math.min(86400,Math.max(0,Math.round(seconds)||0)),period:practicePeriod(now.getHours())})
  if(d.planDay<84)d.planDay=Math.max(d.planDay,Math.min(84,d.days.length))
  save()
}
function lowMotion(){return d.still||!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches}
