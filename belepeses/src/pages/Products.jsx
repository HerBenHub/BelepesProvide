
export default function Products() {
  const products = [
    { id: 1, name: 'Termék 1', price: '5000 Ft', description: 'Kiváló minőségű termék' },
    { id: 2, name: 'Termék 2', price: '7500 Ft', description: 'Prémium választék' },
    { id: 3, name: 'Termék 3', price: '3000 Ft', description: 'Legjobb ár-érték arány' }
  ];

  return (
    <div className="container py-4">
      <h1 className="mb-4">Termékeink</h1>
      <p className="lead mb-4">Fedezze fel széles termékkínálatunkat, amely az Ön számára elérhető.</p>
      
      <div className="row g-4">
        {products.map(product => (
          <div key={product.id} className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text">{product.description}</p>
                <p className="text-primary fw-bold">{product.price}</p>
              </div>
              <div className="card-footer bg-white border-0">
                <button className="btn btn-primary w-100">Kosárba</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}