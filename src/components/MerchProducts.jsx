import AppLink from './AppLink.jsx'
import ResponsiveImage from './ResponsiveImage.jsx'
import './MerchProducts.css'

export default function MerchProducts({ items }) {
  return (
    <div className="merch-products">
      {items.map((item) => (
        <article key={item._key} className="merch-product">
          <ResponsiveImage image={item.image} loading="lazy" className="merch-product__image" />
          <div className="merch-product__details">
            <h3 className="merch-product__title">{item.title}</h3>
            {item.price && <p className="merch-product__price">{item.price}</p>}
            {item.highlights?.length > 0 && (
              <ul className="merch-product__highlights">
                {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            )}
            {item.productLink && <AppLink link={item.productLink} className="release-spotlight__cta" />}
          </div>
        </article>
      ))}
    </div>
  )
}
