type PageHeaderProps = {
  noticeDateLabel?: string
}

function PageHeader({ noticeDateLabel }: PageHeaderProps) {
  return (
    <header className="page-heading">
      <div>
        <p className="eyebrow">인천국제공항</p>
        <h1>승객 예고</h1>
      </div>
      <p className="lead">
        제1·제2 여객터미널의 시간대별 예상 승객 수입니다.
        {noticeDateLabel ? ` (${noticeDateLabel})` : ''}
      </p>
    </header>
  )
}

export default PageHeader
