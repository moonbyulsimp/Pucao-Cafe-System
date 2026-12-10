import { Button, Icon } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function Home({ go, products, onSelectFulfillment, onSelectProduct }) {
  const handleStartOrder = (fulfillmentType) => {
    onSelectFulfillment?.(fulfillmentType)
    go('menu')
  }
  const featured = products.filter((p) => ['Spanish Latte', 'Matcha Latte', 'Waffle'].includes(p.name))
  return (
    <div className="customer-page home-page">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow light">PARDO, CEBU</span>
          <h1>
            Ngapé Ta Bai.
            <br />
        
          </h1>
          <p>Good coffee, comforting food, and zero hassle—order ahead for a quick pickup or get your Pucào favorites delivered to you anytime.</p>
          <Button variant="cream" onClick={() => go('menu')}>
            Explore the menu <Icon name="arrow" />
          </Button>
        </div>
        <img src="/pucao-hero.webp" alt="Pucao Cafe" />
        <div className="hero-hours">
          <Icon name="clock" />
          <span>
            <b>Opening hours</b> Wed–Sun, 2:00 PM–12:00 AM · Closed Mon–Tue
          </span>
        </div>
      </section>

      <section className="fulfillment-intro">
        <div>
          <span className="eyebrow">HOW IT WORKS</span>
          <h2>Your coffee, your way.</h2>
          <p className="muted">Choose the option that fits your day. No dine-in booking needed.</p>
        </div>
        <div className="fulfill-grid">
          <article>
            <span className="round-icon">
              <Icon name="coffee" />
            </span>
            <div>
              <h3>Pickup</h3>
              <p>Order ahead, choose a time, and collect from Pucào in Cebu City.</p>
              <button onClick={() => handleStartOrder('Pickup')}>
                Order for pickup <Icon name="arrow" size={16} />
              </button>
            </div>
          </article>
          <article>
            <span className="round-icon">
              <Icon name="box" />
            </span>
            <div>
              <h3>Delivery</h3>
              <p>Available within Cebu City, with a clear delivery estimate for your area.</p>
              <button onClick={() => handleStartOrder('Delivery')}>
                Order for delivery <Icon name="arrow" size={16} />
              </button>
            </div>
          </article>
        </div>
      </section>

      <section className="featured-menu">
        <div className="section-head">
          <div>
            <span className="eyebrow">PUCÀO FAVORITES</span>
            <h2>Made for every kind of day.</h2>
          </div>
          <button className="text-link" onClick={() => go('menu')}>
            View full menu →
          </button>
        </div>
        <div className="featured-grid">
          {featured.map((p) => (
            <article
              key={p.productID}
              style={{ cursor: 'pointer' }}
              onClick={() => (onSelectProduct ? onSelectProduct(p) : go('menu'))}
            >
              {p.imageURL ? (
                <div className="item-img">
                  <img src={p.imageURL} alt={p.name} loading="lazy" />
                </div>
              ) : (
                <div className="product-placeholder">
                  <Icon name={p.categoryID === 4 ? 'box' : 'coffee'} size={30} />
                </div>
              )}
              <div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <b>{peso(p.price)}</b>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}