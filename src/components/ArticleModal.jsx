import React, { useEffect } from 'react'
import './article-modal.css' // add styles below

const ArticleModal = ({ article, onClose }) => {
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose() } // close on Esc
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // stopPropagation prevents clicks inside modal from closing it
  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <img className="modal-image" src={article.image_url || ''} alt={article.title || ''} />
        <h2 className="modal-title">{article.title}</h2>
        <p className="modal-source">{article.source_name} • {article.pubDate}</p>
        <p className="modal-desc">{article.description || article.content || 'No extra description.'}</p>
        <a className="modal-link" href={article.link || article.source_url} target="_blank" rel="noreferrer">Read original</a>
      </div>
    </div>
  )
}

export default ArticleModal