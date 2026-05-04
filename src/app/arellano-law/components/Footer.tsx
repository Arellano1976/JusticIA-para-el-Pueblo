const HOME_URL = 'https://www.justiciaparaelpueblo.com/';
const WA_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '523311018309';
const TIKTOK_URL = process.env.NEXT_PUBLIC_TIKTOK_URL ?? 'https://www.tiktok.com/@aarellano007';
const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="al-footer" id="contacto" aria-label="Pie de página">
      <div className="al-container">
        <div className="al-footer-grid">
          {/* Brand */}
          <div className="al-footer-brand-col">
            <div className="al-footer-brand">ARELLANO LAW FIRM</div>
            <p className="al-footer-tagline">
              Justicia profesional al alcance de todos los mexicanos.
              Documentos legales redactados por el Mtro. Arturo Arellano Guzmán,
              con más de 25 años de experiencia litigando en juzgados de toda la República.
            </p>
            <div className="al-footer-latin">Fiat Iustitia · Et Pereat Mundus</div>
          </div>

          {/* Servicios */}
          <div className="al-footer-col">
            <h4>Servicios</h4>
            <ul>
              {[
                'Pensión Alimenticia',
                'Divorcio Voluntario',
                'Denuncia ante MP',
                'Amparo Indirecto',
                'Demanda Laboral',
                'Contrato Civil',
              ].map(s => (
                <li key={s}>
                  <a href={HOME_URL}>{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div className="al-footer-col">
            <h4>Empresa</h4>
            <ul>
              <li><a href="#abogado">El Abogado</a></li>
              <li><a href="#areas">Servicios</a></li>
              <li><a href="#comparativo">¿Por qué nosotros?</a></li>
              <li><a href={HOME_URL}>Generar documento</a></li>
              <li>
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  TikTok
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div className="al-footer-col">
            <h4>Contacto</h4>
            <ul>
              <li>
                <a
                  href={`https://wa.me/${WA_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="mailto:contacto@arellanolawfirm.mx">
                  contacto@arellanolawfirm.mx
                </a>
              </li>
              <li>
                <a href="#inicio">Inicio</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="al-footer-disclaimer" role="contentinfo">
          <p>
            © {CURRENT_YEAR} Arellano Law Firm · En colaboración con JusticIA para el Pueblo.
            Todos los derechos reservados.
          </p>
          <p>
            Los documentos generados por JusticIA para el Pueblo son redactados con asistencia de
            inteligencia artificial bajo la supervisión del Mtro. Arturo Arellano Guzmán, cédula
            profesional 3271084. No constituyen asesoría legal personalizada. Para atención
            directa, contáctenos por WhatsApp.
          </p>
          <p>
            Servicio disponible en los 32 estados de la República Mexicana.
            Sede principal: Guadalajara, Jalisco, México.
          </p>
        </div>
      </div>
    </footer>
  );
}
