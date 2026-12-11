import type { ServiceVisual } from "../../../content/negocios";

/* Decorative illustrations for work.tito.website. Pure markup + CSS, no images. All aria-hidden. */

function BrowserMock() {
  return (
    <div className="mock mock-browser">
      <div className="mock-browser__bar"><i /><i /><i /><span>labodega.co</span></div>
      <div className="mock-browser__body">
        <div className="mock-browser__nav"><b /><span /><span /><span /></div>
        <div className="mock-browser__hero">
          <div>
            <strong>Pan artesanal todos los días</strong>
            <span className="mock-line" />
            <span className="mock-line mock-line--short" />
            <em>Pedir ahora</em>
          </div>
          <div className="mock-browser__img" />
        </div>
        <div className="mock-browser__cards"><span /><span /><span /></div>
      </div>
    </div>
  );
}

function PhoneMock() {
  return (
    <div className="mock mock-phone">
      <div className="mock-phone__notch" />
      <div className="mock-phone__screen">
        <p className="mock-phone__title">Tu pedido</p>
        <div className="mock-phone__item"><span className="mock-dot mock-dot--orange" /><b>Combo familiar</b><em>x1</em></div>
        <div className="mock-phone__item"><span className="mock-dot mock-dot--green" /><b>Jugo natural</b><em>x2</em></div>
        <div className="mock-phone__item"><span className="mock-dot mock-dot--pink" /><b>Postre del día</b><em>x1</em></div>
        <div className="mock-phone__track">
          <span>Preparando</span>
          <div><i /></div>
        </div>
        <em className="mock-phone__cta">Confirmar pedido</em>
      </div>
    </div>
  );
}

function ChatMock() {
  return (
    <div className="mock mock-chat">
      <div className="mock-chat__head"><span className="mock-chat__avatar">IA</span><div><b>Asistente</b><small>en línea</small></div></div>
      <p className="mock-chat__msg mock-chat__msg--in">¡Hola! ¿Quieres ver el menú o hacer un pedido?</p>
      <p className="mock-chat__msg mock-chat__msg--out">Un pedido para las 7 pm</p>
      <p className="mock-chat__msg mock-chat__msg--in">Perfecto. ¿A qué dirección lo enviamos?</p>
    </div>
  );
}

function ShopMock() {
  return (
    <div className="mock mock-shop">
      <div className="mock-shop__grid">
        {["orange", "purple", "green", "pink"].map((tone) => (
          <div key={tone} className="mock-shop__item">
            <div className={`mock-shop__img n-tone-${tone}`} />
            <span className="mock-line" />
            <b>$ — —</b>
          </div>
        ))}
      </div>
      <em className="mock-shop__cart">Carrito · 3</em>
    </div>
  );
}

function DashboardMock() {
  return (
    <div className="mock mock-dash">
      <div className="mock-dash__kpis">
        <div><small>Pedidos</small><b>128</b></div>
        <div><small>Stock bajo</small><b>4</b></div>
      </div>
      <div className="mock-dash__chart">
        {[38, 55, 42, 70, 62, 84, 76].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
      </div>
      <div className="mock-dash__rows"><span /><span /><span /></div>
    </div>
  );
}

export function ServiceMock({ visual }: { readonly visual: ServiceVisual }) {
  switch (visual) {
    case "web": return <BrowserMock />;
    case "app": return <PhoneMock />;
    case "chat": return <ChatMock />;
    case "shop": return <ShopMock />;
    case "dashboard": return <DashboardMock />;
  }
}

