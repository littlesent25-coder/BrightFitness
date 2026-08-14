import { useEffect, useState, type CSSProperties } from 'react'
import './App.css'
import logoImage from './assets/images/Logo.jpeg'

const imageModules = import.meta.glob('./assets/images/WhatsApp*.jpeg', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const productImages = Object.entries(imageModules)
  .sort(([first], [second]) => first.localeCompare(second, undefined, { numeric: true }))
  .map(([, image]) => image)

const productDetails = [
  {
    name: 'Inversion Gravity Boots',
    description: 'Padded ankle cuffs with strong metal hooks that secure to a pull-up bar for controlled inverted core and bodyweight exercises.',
  },
  {
    name: 'Color-Coded Push-Up Board',
    description: 'A portable push-up platform with removable handles and marked positions for targeting the chest, shoulders, back, and triceps.',
  },
  {
    name: '2-in-1 Stepper & Waist Twister',
    description: 'A supported lower-body stepper paired with a rotating waist disc for leg movement, balance, cardio, and torso exercises.',
  },
  {
    name: 'Hip Abductor & Inner-Thigh Trainer',
    description: 'A seated resistance trainer with padded leg supports for focused hip, glute, and inner-thigh exercises.',
  },
  {
    name: 'Classic Foosball Table',
    description: 'A full freestanding football game table with player rods, score counters, and a wood-finish cabinet for competitive indoor play.',
  },
  {
    name: 'Motorised Home Treadmill',
    description: 'A compact powered treadmill with a running belt, front console, and safety key for walking and indoor cardio sessions.',
  },
  {
    name: 'Adjustable Dumbbell & Barbell Set',
    description: 'Interchangeable weight plates, handles, and connecting bars packed in a moulded storage case for flexible strength training.',
  },
  {
    name: 'Hydraulic Mini Stepper with Resistance Bands',
    description: 'A compact twin-pedal stepper with resistance cords for low-impact cardio and simultaneous upper-body movement.',
  },
  {
    name: 'Complete Chrome Weight Set',
    description: 'A versatile free-weight collection with chrome plates, dumbbell handles, and bar attachments for home strength workouts.',
  },
  {
    name: 'Chrome Adjustable Dumbbell Pair',
    description: 'Plate-loaded chrome dumbbells with spin-lock collars for changing resistance across curls, presses, rows, and raises.',
  },
  {
    name: 'Bench Press Station with Barbell Rack',
    description: 'A padded workout bench with an integrated barbell stand for bench presses and supported free-weight exercises.',
  },
  {
    name: 'Foldable Outdoor Table Tennis Table',
    description: 'A weather-ready table-tennis setup with a central net and foldable halves for play, practice, and easier storage.',
  },
  {
    name: 'Full-Body Massage Chair',
    description: 'A reclining massage chair with a padded headrest, arm wells, leg enclosure, and built-in control display for full-body relaxation.',
  },
  {
    name: 'Multi-Function Abdominal Trainer',
    description: 'An all-in-one seated trainer with padded supports, resistance arms, pedals, and exercise ropes for core and full-body workouts.',
  },
  {
    name: 'Indoor Table Tennis Table',
    description: 'A full-size blue table-tennis table with a fitted net and sturdy folding frame for games and solo practice.',
  },
  {
    name: 'Stationary Exercise Bike',
    description: 'An indoor cycling bike with an adjustable saddle, enclosed flywheel, pedals, and front stabilisers for cardio training.',
  },
  {
    name: 'Hex Dumbbell Pairs',
    description: 'Rubber-coated hex dumbbells in multiple weight options, shaped to resist rolling during strength and conditioning sessions.',
  },
  {
    name: 'Handlebar Stepper Machine',
    description: 'An upright home stepper with a full support handle, twin pedals, resistance cylinders, and a compact exercise counter.',
  },
  {
    name: 'Boxed Mini Stepper Collection',
    description: 'A stocked collection of compact mini steppers, shown boxed with their twin pedals and ready for home cardio workouts.',
  },
  {
    name: 'Multi-Function Ab Trainer - Feature View',
    description: 'A detailed view of the padded multi-exercise station, including its ab supports, pedals, resistance ropes, springs, and adjustment points.',
  },
  {
    name: 'Exercise Mats with Carry Straps',
    description: 'Cushioned roll-up fitness mats in assorted colours, complete with carry straps for yoga, stretching, floor work, and easy transport.',
  },
  {
    name: 'Venum Boxing Gloves - Orange',
    description: 'Padded orange boxing gloves with wrist closures for bag work, pad sessions, sparring practice, and combat training.',
  },
  {
    name: 'Venum Boxing Gloves - Red',
    description: 'Padded red boxing gloves with secure wrist closures for boxing drills, mitt work, and striking practice.',
  },
  {
    name: 'Fingerless Weightlifting Gloves',
    description: 'Padded half-finger training gloves with wrist fastenings and palm protection for lifting, cycling, and gym workouts.',
  },
  {
    name: 'Molten GL7 Basketball',
    description: 'A full-size Molten GL7 basketball with a traditional panel design and textured surface for confident handling on the court.',
  },
  {
    name: 'Electric Skateboard Kit with Carry Bag',
    description: 'A complete electric skateboard package shown with its handheld remote, charger, accessories, and protective carry bag.',
  },
]

const products = productImages.map((image, index) => {
  const details = productDetails[index] ?? {
    name: `Bright Fitness Product ${index + 1}`,
    description: 'Fitness equipment from the Bright Fitness collection.',
  }

  return { ...details, image }
})

const sellerWhatsapp =
  'https://wa.me/2348160000000?text=Hello%20Bright%20Fitness%2C%20I%20would%20like%20to%20enquire%20about%20your%20fitness%20products.'

type Product = (typeof products)[number]

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <article className="product-card" style={{ '--card-index': index } as CSSProperties}>
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} className="product-image" loading={index > 2 ? 'lazy' : 'eager'} />
        <span className="product-number">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="product-content">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <a
          className="product-link"
          href={`${sellerWhatsapp}%20I%27m%20interested%20in%20${encodeURIComponent(product.name)}.`}
          target="_blank"
          rel="noreferrer"
        >
          Enquire on WhatsApp
          <span aria-hidden="true" className="link-arrow" />
        </a>
      </div>
    </article>
  )
}

function App() {
  const [showMore, setShowMore] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const visibleProducts = showMore ? products : products.slice(0, 3)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    productImages.forEach((source) => {
      const image = new Image()
      image.src = source
    })

    const timer = window.setTimeout(() => {
      document.body.style.overflow = previousOverflow
      setIsLoading(false)
    }, 3000)

    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = previousOverflow
    }
  }, [])

  if (isLoading) {
    return (
      <div className="site-loader" role="status" aria-live="polite" aria-label="Bright Fitness is loading">
        <div className="loader-mark">
          <span className="loader-orbit" aria-hidden="true" />
          <img src={logoImage} alt="" />
        </div>
        <p>Bright Fitness</p>
        <span className="loader-caption">Preparing your experience</span>
      </div>
    )
  }

  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Bright Fitness home">
          <img src={logoImage} alt="" className="brand-logo" />
          <span>Bright Fitness</span>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href={sellerWhatsapp} target="_blank" rel="noreferrer">
          Get in touch
        </a>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">New season, stronger you</p>
            <h1>Fitness essentials for your strongest self.</h1>
            <p className="hero-text">
              Thoughtfully selected equipment that brings studio-level quality to every strength, mobility, and
              recovery session.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#products">
                Explore the collection
                <span aria-hidden="true" className="link-arrow" />
              </a>
            </div>
            <dl className="hero-points">
              <div>
                <dt>Premium</dt>
                <dd>Quality-first selection</dd>
              </div>
              <div>
                <dt>Fast</dt>
                <dd>Direct seller support</dd>
              </div>
              <div>
                <dt>Focused</dt>
                <dd>Gear for real routines</dd>
              </div>
            </dl>
          </div>

          <div className="hero-visual" aria-label="Featured Bright Fitness product">
            <img src={products[0]?.image} alt={products[0]?.name ?? 'Bright Fitness product'} />
            <div className="hero-visual-caption">
              <span>Featured equipment</span>
              <strong>Train with intention.</strong>
            </div>
          </div>
        </section>

        <section id="products" className="section-block products-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">The collection</p>
              <h2>Built to move with you.</h2>
            </div>
            <p className="section-intro">
              Explore training essentials chosen to make every session feel considered, capable, and complete.
            </p>
          </div>

          <div className="product-grid" id="product-grid">
            {visibleProducts.map((product, index) => (
              <ProductCard product={product} index={index} key={`${product.name}-${index}`} />
            ))}
          </div>

          {products.length > 3 && (
            <div className="see-more-wrap">
              <button
                type="button"
                className="see-more-btn"
                onClick={() => setShowMore((value) => !value)}
                aria-expanded={showMore}
                aria-controls="product-grid"
              >
                {showMore ? 'Show fewer products' : `See all ${products.length} products`}
                <span aria-hidden="true" className={`chevron ${showMore ? 'up' : ''}`} />
              </button>
            </div>
          )}
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-copy">
            <p className="eyebrow">Start a conversation</p>
            <h2>Find the right gear for your routine.</h2>
            <p>
              Tell us how you train and what you want to improve. We will help you choose the equipment that fits.
            </p>
          </div>
          <a className="contact-action" href={sellerWhatsapp} target="_blank" rel="noreferrer">
            <span>
              <small>Talk to a product specialist</small>
              Message us on WhatsApp
            </span>
            <span className="contact-arrow" aria-hidden="true" />
          </a>
        </section>
      </main>

      <footer className="footer">
        <a className="footer-brand" href="#home">
          <img src={logoImage} alt="" />
          Bright Fitness
        </a>
        <p>&copy; 2026 Bright Fitness. Built by Michealz</p>
        <a href="#home">Back to top</a>
      </footer>
    </div>
  )
}

export default App

