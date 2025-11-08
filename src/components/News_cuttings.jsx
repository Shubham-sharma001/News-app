// ...existing code...
import { useState, useEffect } from 'react'
import './news-cutting.css'
import ArticleModal from './ArticleModal'

const News_cuttings = ({inpvalue,tab}) => {
  const [DATA, setDATA] = useState(null)

  // new: selected article + modal flag
  const [selectedArticle, setSelectedArticle] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  function openModal(article) {
    setSelectedArticle(article)     // remember which article to show
    setIsModalOpen(true)            // show modal
    document.body.style.overflow = 'hidden' // optional: stop background scroll
  }

  function closeModal() {
    setIsModalOpen(false)           // hide modal
    setSelectedArticle(null)        // clear selection
    document.body.style.overflow = '' // restore scroll
  }


  async function fetch_data() {
    
    const q = encodeURIComponent(inpvalue || tab)
    const url = `https://newsdata.io/api/1/latest?apikey=pub_f93266ebd1f643f3a4fa9af48d16d8b0&q=${q}&prioritydomain=top`//New api key-------
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error('Error fetching data')
      const data = await res.json()
      console.log(data)
      setDATA(data) // store full response object
    } catch (error) {
      console.error(error)
      setDATA({ results: [] })
    }
  }

  useEffect(() => { fetch_data() },[inpvalue,tab] )

  if (!DATA || !Array.isArray(DATA.results)) return <div id='loading'>Loading...</div>

  return (
    <>
      {DATA.results.map((article, idx) => {
        return (
          <div 
          // className={()=>{return isModalOpen?"small-frames"+" isopen":"small-frames"}} 
          className="small-frames"
          key={article.article_id || idx}
          onClick={()=>openModal(article)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter') openModal(article) }} /* keyboard support */
          
          >
            <div className="news-img">
              <img src={article.image_url || ''} alt={article.title || 'news'} />
            </div>
            <div className="details">
              <h1 className='heading'>{article.title || 'No title'}</h1>
              <div className="category">
                <p>Category:</p>
                <span>{article.category?.[0]?.toUpperCase() || 'N/A'}</span>
              </div>
              <div className="sourse_name">
                <p>Source Name:</p>
                <span>{article.source_name || 'Unknown'}</span>
              </div>
              <div className="webLink">
                <img src={article.source_icon || ''} alt={article.source_name || ''} />
                <a href={article.link || article.source_url} target="_blank" rel="noreferrer">
                  {article.source_url || article.link || 'Source'}
                </a>
              </div>
              <div className="time-details">
                <i className="fa-solid fa-calendar-days"></i>
                <span>{article.pubDate || '—'}</span>
              </div>
            </div>
          </div>
        )
      })}
      {isModalOpen && selectedArticle && (
        <ArticleModal article={selectedArticle} onClose={closeModal} />
      )}
    </>
  )
}

export default News_cuttings
// ...existing code...
// import { useState,useEffect } from 'react'
// import './news-cutting.css'

// const News_cuttings = () => {
//   const [DATA, setDATA] = useState(null)
//   async function fetch_data(){
//     let url='https:newsdata.io/api/1/latest?apikey=pub_ef0b7f0ae4a7408f991c2e6ac3b338d9&q=US%20tariffs&prioritydomain=top'//old api key----------------
//     try {
//       let res=await fetch(url);
//       if(!res.ok){
//         throw "Error in featching data-----"
//       }
//       let data=await res.json();
//       console.log(data)
//       setDATA(...data);
//     } catch (error) {
//       console.log(error)
//     }
//   }
//   useEffect(() => {
//     fetch_data()
    
//   }, [])
  
// //     let data={
// //   status: "success",
// //   totalResults: 3003,
// //   results: [
// //     {
// //       article_id: "ba90e86a660ff4e9502b03805981ee52",
// //       link: "https://www.prnewswire.com/news-releases/stockholder-alert-robbins-llp-informs-investors-of-the-carmax-inc-class-action-lawsuit-302603299.html",
// //       title: "Stockholder Alert: Robbins LLP Informs Investors of the CarMax, Inc. Class Action Lawsuit",
// //       description: "SAN DIEGO, Nov. 4, 2025 /PRNewswire/ -- Robbins LLP informs stockholders that a class action was filed on behalf of all investors who purchased or otherwise acquired CarMax, Inc. (NYSE:KMX) securities between June 20, 2025 and September 24, 2025. CarMax sells used cars. It describes...",
// //       content: "ONLY AVAILABLE IN PAID PLANS",
// //       keywords: [
// //         "lgl"
// //       ],
// //       creator: [
// //         "Cision PR Newswire"
// //       ],
// //       language: "english",
// //       country: [
// //         "united states of america"
// //       ],
// //       category: [
// //         "business"
// //       ],
// //       pubDate: "2025-11-04 05:21:00",
// //       pubDateTZ: "UTC",
// //       image_url: "https://mma.prnewswire.com/media/1321386/Robbins_LLP_Logo.jpg?p=original",
// //       video_url: null,
// //       source_id: "cision",
// //       source_name: "Pr Newswire",
// //       source_priority: 90496,
// //       source_url: "https://www.prnewswire.com",
// //       source_icon: "https://n.bytvi.com/cision.jpg",
// //       sentiment: "ONLY AVAILABLE IN PROFESSIONAL AND CORPORATE PLANS",
// //       sentiment_stats: "ONLY AVAILABLE IN PROFESSIONAL AND CORPORATE PLANS",
// //       ai_tag: "ONLY AVAILABLE IN PROFESSIONAL AND CORPORATE PLANS",
// //       ai_region: "ONLY AVAILABLE IN CORPORATE PLANS",
// //       ai_org: "ONLY AVAILABLE IN CORPORATE PLANS",
// //       ai_summary: "ONLY AVAILABLE IN PAID PLANS",
// //       duplicate: true
// //     }
// //   ]
// // }
// // const [link, setlink] = useState(data.results[0].image_url)
// // const [heading, setheading] = useState(data.results[0].title)
// // const [catogory, setcatogory] = useState(data.results[0].category[0])
// // const [D_time, setD_time] = useState(data.results[0].pubDate)
// // const [Surl, setSurl] = useState(data.results[0].source_url)
// // const [Sicon, seticon] = useState(data.results[0].source_icon)
// // const [Sname, setsname] = useState(data.results[0].source_name)

//   return (
//     <>
//     {DATA.results.map((arr,id)=>{
//       return(
//         <div className="small-frames" key={id}>
//             <div className="news-img">
//                 <img src={arr.image_url} alt="news logo" />
//             </div>
//             <div className="details">
//                 <h1 className='heading'>{title}</h1>
//                 <div className="category"> 
//                     <p>Category:</p>
//                     <span>{category[0].toUpperCase()}</span>
//                 </div>
//                 <div className="sourse_name">
//                     <p>Source Name:</p>
//                     <span>{source_name}</span>
//                 </div>
//                 <div className="webLink">
//                     <img src={source_icon} alt="icon" />
//                     <a href={source_url} >{source_url}</a>
//                 </div>
//                 <div className="time-details">
//                     <i className="fa-solid fa-calendar-days"></i>
//                     <span>{pubDate}</span>
//                 </div>
//             </div>
//         </div>
//       )
//     })}
//     </>
//   )
// }

// export default News_cuttings