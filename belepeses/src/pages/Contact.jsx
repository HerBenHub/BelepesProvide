

export default function Contact() {
  return (
    <div className="container py-4">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          <h1 className="mb-4">Kapcsolat</h1>
          <p className="lead mb-4">Ha bármilyen kérdése van, vegye fel velünk a kapcsolatot!</p>
          
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <form>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Név</label>
                  <input type="text" className="form-control" id="name" placeholder="Az Ön neve" />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email cím</label>
                  <input type="email" className="form-control" id="email" placeholder="email@example.com" />
                </div>
                <div className="mb-3">
                  <label htmlFor="subject" className="form-label">Tárgy</label>
                  <input type="text" className="form-control" id="subject" placeholder="Üzenet tárgya" />
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">Üzenet</label>
                  <textarea className="form-control" id="message" rows="5" placeholder="Írja ide üzenetét..."></textarea>
                </div>
                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg">Küldés</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}