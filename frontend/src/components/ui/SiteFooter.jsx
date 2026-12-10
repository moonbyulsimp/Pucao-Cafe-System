import { Logo } from './Logo'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <Logo light />
        <p>Good coffee and comforting food, made in Cebu City.</p>
      </div>
      <div>
        <h3>Opening hours</h3>
        <p>
          Wednesday to Sunday
          <br />
          <b>2:00 PM to 12:00 AM</b>
        </p>
        <p>Closed Monday and Tuesday</p>
      </div>
      <div>
        <h3>Contact</h3>
        <dl>
          <div>
            <dt>Phone</dt>
            <dd>0995 835 9703</dd>
          </div>
          <div>
            <dt>Facebook</dt>
            <dd>https://www.facebook.com/p/Puc%C3%A0o-Caf%C3%A9-100064270022296/</dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd>Upper Genes Compound, Quiot, Pardo, Cebu City</dd>
          </div>
        </dl>
      </div>
    </footer>
  )
}
