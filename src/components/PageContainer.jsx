import './PageContainer.css'

function PageContainer({ title, eyebrow, description, actions, children }) {
  return (
    <div className="page-container animate-fade-in">
      <header className="page-header-block">
        <div className="page-header-info">
          {eyebrow && <p className="page-eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {description && <p className="page-description">{description}</p>}
        </div>
        {actions && <div className="page-header-actions">{actions}</div>}
      </header>
      <div className="page-content">
        {children}
      </div>
    </div>
  )
}

export default PageContainer
