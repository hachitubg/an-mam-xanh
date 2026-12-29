let installPrompt=null
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e})
window.addEventListener('appinstalled',()=>{installPrompt=null;closeSheet();notify('Đã thêm An vào thiết bị')})
async function addToHome(){
  if(!installPrompt)return installHelp()
  const prompt=installPrompt;installPrompt=null
  try{await prompt.prompt();await prompt.userChoice}catch{}
  if(el('sheet').open)installHelp()
}
function installHelp(){
  const installed=window.matchMedia?.('(display-mode: standalone)').matches||window.navigator?.standalone
  sheet('An trên điện thoại',`<p>${installed?'Bạn đang mở An từ màn hình chính.':'Đưa An ra màn hình chính để mở thẳng vào một bài đọc.'}</p>
    ${installed?'':installPrompt?'<button class="wide pill" onclick="addToHome()">Cài An</button>':
    '<h3>iPhone hoặc iPad</h3><p>Mở trong Safari, chạm Chia sẻ rồi chọn Thêm vào Màn hình chính.</p><h3>Android</h3><p>Trong trình đơn của Chrome, chọn Thêm vào màn hình chính hoặc Cài đặt ứng dụng.</p>'}
    <h3>Khi không có mạng</h3>
    <p id=offlineState>Kiểm tra bộ nhớ trên máy…</p><small>Đăng nhập, đồng bộ Sổ tay, tải bài mới và một số giọng đọc cần kết nối mạng.</small>`)
  const state=el('offlineState')
  window.caches?.match('./index.html').then(r=>{
    state.textContent=r?'Đã có bản đọc và thiền ngoại tuyến trên máy này.':'Chưa có bản ngoại tuyến. Mở lại khi có mạng để lưu bản mới nhất.'
  }).catch(()=>state.textContent='Không kiểm tra được bộ nhớ trên thiết bị.')
  if(!window.caches)state.textContent='Trình duyệt này không hỗ trợ lưu ngoại tuyến.'
}
