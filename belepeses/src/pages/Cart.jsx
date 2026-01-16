
export default function Cart() {
  return (
    <div className="container py-4">
      <h1 className="mb-4">Bevásárló Kosár</h1>
      <div className="row">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <p className="text-muted">A kiválasztott tételek itt jelennek meg.</p>
              <div className="alert alert-info" role="alert">
                <i className="bi bi-info-circle"></i> Kosara jelenleg üres.
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-4 mt-3 mt-lg-0">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Összesítés</h5>
              <hr />
              <div className="d-flex justify-content-between mb-2">
                <span>Részösszeg:</span>
                <span>0 Ft</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Szállítás:</span>
                <span>0 Ft</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold">
                <span>Összesen:</span>
                <span>0 Ft</span>
              </div>
              <button className="btn btn-success w-100 mt-3" disabled>Megrendelés</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}