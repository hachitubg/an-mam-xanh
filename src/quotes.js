// Short Vietnamese translations by An. Each blockquote cites the English excerpt.
const bookQuotes='https://www.goodreads.com/work/quotes/18076457-search-inside-yourself-the-unexpected-path-to-achieving-success-happin'
const authorQuotes='https://www.goodreads.com/author/quotes/5285801.Chade_Meng_Tan?page='
const practiceQuotes='https://chickenscrawlings.com/2016/01/08/books-search-inside-yourself/'
const bookNotes='https://blas.com/search-inside-yourself/'
const quotes=[
  ['Hãy bắt đầu mỗi ý nghĩ bằng lòng tử tế và một chút hài hước.',authorQuotes+'2'],
  ['Thư giãn là nền tảng của sự tập trung sâu.',bookNotes],
  ['Người này cũng mong được hạnh phúc, giống như tôi.',practiceQuotes],
  ['Ngay khi nhận ra một cảm xúc, bạn đã không còn hoàn toàn bị nó cuốn đi.',authorQuotes+'3'],
  ['Điều cốt yếu là thực hành.',authorQuotes+'2'],
  ['Hạnh phúc không phải là điều ta theo đuổi. Đó là điều ta cho phép mình đón nhận.',bookQuotes],
  ['Mỗi khi sự chú ý đi xa, bạn chỉ cần thật nhẹ nhàng đưa nó trở về.','https://sourcesofinsight.com/two-minute-mindfulness-exercise/'],
  ['Tự tin không đồng nghĩa với tự cao.',authorQuotes+'2'],
  ['Đừng tự trách mình vì đang thấy không ổn.',bookQuotes+'?page=2'],
  ['Tôi mong người này được hạnh phúc.',practiceQuotes],
  ['Sự chú ý là nền tảng của mọi năng lực nhận thức và cảm xúc bậc cao.',bookQuotes+'?page=2'],
  ['Cảm xúc chỉ là điều bạn cảm thấy, chứ không phải con người bạn.',bookNotes],
  ['Hạnh phúc đơn giản là được hiện hữu.',bookQuotes+'?page=2']
]
const quoteInterval=15*60*1000
function quoteAt(ms){
  return quotes[Math.floor(ms/quoteInterval)%quotes.length]
}
function quotePanel(){
  const [line,source]=quoteAt(Date.now())
  return `<figure class=bookQuote>
    <blockquote cite="${source}">${line}</blockquote>
    <figcaption>Chade-Meng Tan · <cite>Search Inside Yourself</cite> · An dịch</figcaption>
  </figure>`
}
// Re-sync after a suspended tab or a cached page restore. Leave open forms intact.
let quoteTimer
function syncQuotes(){
  if(quoteTimer)clearTimeout(quoteTimer)
  if(document.hidden)return
  const now=Date.now()
  const [line,source]=quoteAt(now)
  document.querySelectorAll?.('.bookQuote blockquote').forEach(node=>{
    if(node.textContent!==line){
      node.textContent=line
      node.cite=source
    }
  })
  quoteTimer=setTimeout(syncQuotes,quoteInterval-now%quoteInterval)
}
document.addEventListener('visibilitychange',syncQuotes)
window.addEventListener('pageshow',syncQuotes)
syncQuotes()
