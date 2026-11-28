"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export function Storefront() {
  const [quantity, setQuantity] = useState(1)
  const [cartCount, setCartCount] = useState(0)
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <main>
      <header className="site-header">
        <Link className="wordmark" href="#top" aria-label="Good Bird home"><span className="brand-mark">gb</span> good bird</Link>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#menu">Today&apos;s menu</a>
          <a href="#story">Our story</a>
          <Link className="account-link" href="/account/login">My account</Link>
        </nav>
      </header>
      <section className="hero" id="top">
        <div className="hero-copy">
          <span className="eyebrow">A LITTLE BIRD TOLD US YOU&apos;RE HUNGRY</span>
          <h1>Good food.<br /><em>Good mood.</em></h1>
          <p className="hero-description">Big-hearted comfort food, made fresh and served with a little extra sunshine. Find your new favorite on today&apos;s menu.</p>
          <div className="hero-actions"><a className="primary-button" href="#menu">ORDER TODAY&apos;S SPECIAL <span aria-hidden="true">↗</span></a><a className="text-button" href="#story">Meet Good Bird</a></div>
          <p className="hero-note">Made with love, served from our little neighborhood truck.</p>
        </div>
        <div className="hero-photo-wrap">
          <Image className="hero-photo" src="/food-truck-bowl.png" alt="Crispy chicken bowl with pickled onions, fresh herbs, lime and sesame" width={1024} height={1024} priority />
          <div className="photo-note"><span className="sun-icon" aria-hidden="true">✳</span><div><strong>Fresh off the truck</strong><span>Small batch. Big flavor.</span></div></div>
        </div>
      </section>
      <section className="menu-section" id="menu">
        <div className="section-heading"><div><span className="eyebrow">THE DAILY GOODNESS</span><h2>Today&apos;s little obsession.</h2></div><p>One special, made fresh every day.</p></div>
        <article className="menu-card">
          <div className="menu-image"><Image src="/food-truck-bowl.png" alt="Honey-chili crispy chicken rice bowl" width={1024} height={1024} /></div>
          <div className="menu-info"><span className="tag">TODAY&apos;S SPECIAL · FAN FAVORITE</span><h3>Honey-chili chicken bowl</h3><p>Golden crispy chicken, sticky honey-chili glaze, fluffy rice, pickled red onion, crunchy greens, cilantro and a squeeze of lime.</p><div className="dish-meta"><span className="price">$14.00</span><div className="quantity" aria-label="Choose quantity"><button aria-label="Remove one" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button><span aria-live="polite">{quantity}</span><button aria-label="Add one" onClick={() => setQuantity((value) => Math.min(10, value + 1))}>+</button></div></div><button className="add-button" onClick={() => { setCartCount((count) => count + quantity); setCartOpen(true) }}>Add to bag · ${(quantity * 14).toFixed(2)}</button></div>
        </article>
      </section>
      <section className="site-footer" id="story"><span className="footer-brand">good bird</span><span>Good things, made fresh in your neighborhood.</span><span>Open today · 11am–7pm</span></section>
      {cartOpen && <aside className="cart-toast" aria-live="polite"><span>{cartCount} {cartCount === 1 ? "bowl" : "bowls"} in your bag · ${(cartCount * 14).toFixed(2)}</span><Link href="/account/login"><button>Continue to checkout</button></Link><button className="cart-toast-close" aria-label="Close bag summary" onClick={() => setCartOpen(false)}>×</button></aside>}
    </main>
  )
}
