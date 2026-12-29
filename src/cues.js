// Only the fixed, published meditation script belongs here. Never add user input.
const voiceSample='Bạn cứ thở tự nhiên. Nhẹ nhàng cảm nhận từng hơi thở.'
const rateSample='Cảm nhận bàn chân bạn đang chạm đất.'
const breathSample='Lắng nghe hơi thở.'
const quickPrompts=['Thả lỏng hai vai.','Cảm nhận một hơi thở tự nhiên.','Nhẹ nhàng đưa sự chú ý trở về.']
const returnAnchor='Nhấn nhẹ gót chân xuống rồi thả. Trong một hơi thở, tìm lại cảm giác mặt sàn đỡ gót chân.'
function guidanceClips(){
  const lines=[voiceSample,rateSample,breathSample,'Hít vào','Thở ra',...quickPrompts,
    'Điều gì vừa kéo bạn đi?',...focusChoices.map(([,guide])=>guide+' '+returnAnchor),
    ...allSessions.flatMap(p=>p.steps)]
  const clips=new Map()
  for(const text of lines){
    let id=0
    for(const c of text)id=(Math.imul(31,id)+c.charCodeAt(0))>>>0
    clips.set(text,'vi-'+id.toString(16).padStart(8,'0')+'.mp3')
  }
  if(new Set(clips.values()).size!==clips.size)throw Error('Duplicate guidance clip ID')
  return clips
}
