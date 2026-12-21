const stages = ['Gieo hạt','Nảy mầm','Vươn lá','Đón bướm','Kết nụ','Nở hoa']
const thresholds = [0,3,7,14,30,60]

function growth(days) {
  const level = thresholds.filter(n => n <= days).length - 1
  return {level, label: stages[level], next: thresholds[level+1]}
}

function complete(state, exercise, now = new Date()) {
  const key = [now.getFullYear(),now.getMonth()+1,now.getDate()].join('-')
  state.done.push(exercise)
  state.days = [...new Set([...(state.days || []), key])]
}

function record(exercise) {
  complete(d, exercise)
  save()
}

function gardenCard() {
  const days = (d.days || []).length
  const { label, next } = growth(days)
  return `<div class="card"><h2>${label}</h2>
  <p>${days} ngày thực hành · ${d.done.length} buổi</p>
  <progress aria-label="Tiến độ lớn lên" style="width:100%;accent-color:#357e54" max="${next||60}" value="${Math.min(60,days)}"></progress>
  <p>${next ? 'Còn '+(next-days)+' ngày tập để đạt mốc '+growth(next).label+'.' : 'Mầm Xanh đã nở hoa!'}</p>
  <button class="pill wide" onclick="play(0,3)">Thiền để tưới cây</button></div>
  <p class="muted">Mỗi ngày tập được tính một lần. Nghỉ vài hôm, cây vẫn ở đây.</p>`
}
