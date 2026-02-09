import "../stylesheets/Servicios.css";
import heroBg from "../assets/hero/hero1.jpg";
import Navbar from "../components/navbar";

import aceroIcon from "../assets/categorias/acero.png";
import polvosIcon from "../assets/categorias/polvos.png";
import maderaIcon from "../assets/categorias/madera.png";
import electricoIcon from "../assets/categorias/electrico.png";
import herramientasIcon from "../assets/categorias/herramientas.png";
import ligerosIcon from "../assets/categorias/ligeros.png";
import plomeriaIcon from "../assets/categorias/plomeria.png";

function Servicios() {
  const categories = [
    {
      name: "Acero",
      img: aceroIcon,
      products: [
        { name: "Varilla 3/8", desc: "Refuerzo de acero para elementos estructurales ligeros." },
        { name: "Varilla 1/2", desc: "Varilla corrugada para refuerzo en losas y castillos." },
        { name: "Varilla 5/8", desc: "Acero estructural para construcciones de mayor carga." },
        { name: "Varilla 3/4", desc: "Refuerzo robusto para columnas y trabes." },
        { name: 'Varilla 1"', desc: "Varilla de alta resistencia para obra pesada." },
        { name: "Alambre recocido", desc: "Ideal para amarres y fijación de acero." },
        { name: "Alambrón", desc: "Base para fabricación de estribos y refuerzos." },
        { name: "Clavo", desc: "Elemento de fijación para madera y cimbra." },
        { name: "Malla soldada 66/10", desc: "Refuerzo para losas y firmes de concreto." },
        { name: "Malla soldada 66/66", desc: "Malla estructural para pisos y pavimentos." },
        { name: "Malla soldada 66/44", desc: "Refuerzo intermedio para superficies de concreto." },
        { name: "Malla soldada 66/88", desc: "Malla de alta resistencia para obra pesada." },
        { name: "Castillo 15x15", desc: "Elemento prefabricado para muros estructurales." },
        { name: "Castillo 15x20", desc: "Refuerzo vertical para muros de carga." }
      ]
    },
    {
      name: "Polvos",
      img: polvosIcon,
      products: [
        { name: "Cemento CEMEX gris 50kg", desc: "Cemento de uso general para construcción." },
        { name: "Cemento CEMEX gris 25kg", desc: "Ideal para trabajos ligeros y reparaciones." },
        { name: "Cemento CEMEX blanco 25kg", desc: "Cemento decorativo para acabados." },
        { name: "Cemento CEMEX blanco 50kg", desc: "Alta blancura para obra arquitectónica." },
        { name: "Mortero CEMEX 50kg", desc: "Mezcla lista para asentado de block y tabique." },
        { name: "Asfalto CEMEX en frío 25kg", desc: "Impermeabilización asfáltica de fácil aplicación." },
        { name: "Cemento CEMEX antihumedad 25kg", desc: "Protección contra filtraciones y humedad." },
        { name: "Cemento Apasco 50kg", desc: "Cemento de alta resistencia estructural." },
        { name: "Cemento Apasco 25kg", desc: "Práctico para obras medianas." },
        { name: "Estuco blanco 25kg", desc: "Acabado fino para muros interiores y exteriores." },
        { name: "Yeso Máximo 40kg", desc: "Ideal para acabados interiores." },
        { name: "Cal 25kg", desc: "Usada en morteros y estabilización de suelos." },
        { name: "Adhesivos Bexel", desc: "Pegazulejos de alto desempeño." },
        { name: "Boquillas Bexel", desc: "Sellado estético para recubrimientos." },
        { name: "Adhesivos CREST", desc: "Adhesivos cerámicos profesionales." },
        { name: "Boquillas CREST", desc: "Boquillas resistentes para juntas." }
      ]
    },
    {
      name: "Madera",
      img: maderaIcon,
      products: [
        { name: "Triplay 12mm", desc: "Tablero para cimbra ligera y muebles." },
        { name: "Triplay 15mm", desc: "Mayor resistencia estructural." },
        { name: "Triplay 18mm", desc: "Uso rudo para cimbra pesada." },
        { name: "Triplay Film Face 15mm", desc: "Alta durabilidad y acabado liso." },
        { name: "Triplay Film Face 18mm", desc: "Cimbra reutilizable de larga vida." },
        { name: "Tablas", desc: "Madera para obra negra y cimbra." },
        { name: "Barrotes", desc: "Soporte estructural en construcción." },
        { name: "Polines", desc: "Apoyo temporal y estructura." },
        { name: 'Chaflán 1"', desc: "Madera perfilada para acabados." },
        { name: "Panel Aislasin", desc: "Aislante térmico para construcción." }
      ]
    },
    {
      name: "Material Eléctrico",
      img: electricoIcon,
      products: [
        { name: "Cable", desc: "Conductor eléctrico para instalaciones." },
        { name: "Contactos", desc: "Conexiones eléctricas seguras." },
        { name: "Apagadores", desc: "Interruptores para control eléctrico." },
        { name: "Rocetas", desc: "Soporte para luminarias." },
        { name: "Canaletas", desc: "Protección y orden del cableado." },
        { name: "Tubo Conduit", desc: "Canalización eléctrica." },
        { name: "Conectores Conduit", desc: "Unión segura de tubería eléctrica." },
        { name: "Poliducto 1/2 100mts", desc: "Conducción flexible de cables." },
        { name: "Poliducto 3/4 100mts", desc: "Mayor capacidad de cableado." },
        { name: "Poliducto corrugado 50mts 1/2", desc: "Flexible y resistente." },
        { name: "Poliducto corrugado 50mts 3/4", desc: "Ideal para instalaciones complejas." },
        { name: "Chalupas 2x4", desc: "Cajas para apagadores y contactos." },
        { name: "Cajas 4x4", desc: "Registro eléctrico estándar." },
        { name: "Cajas hexagonales", desc: "Soporte para luminarias." },
        { name: "Guías para cable", desc: "Facilitan la instalación eléctrica." },
        { name: "Cable uso rudo", desc: "Alta resistencia para trabajo pesado." }
      ]
    },
    {
      name: "Herramientas",
      img: herramientasIcon,
      products: [
        { name: "Pulidores", desc: "Acabados profesionales." },
        { name: "Rotomartillo", desc: "Perforación en concreto." },
        { name: "Esmeriladores", desc: "Corte y desbaste." },
        { name: "Taladros", desc: "Perforación precisa." },
        { name: "Rotomartillos SDS", desc: "Trabajo pesado continuo." },
        { name: "Lijadoras orbitales", desc: "Acabados finos." },
        { name: "Sierras circulares", desc: "Corte recto en madera." },
        { name: "Sierras eléctricas de mesa", desc: "Cortes precisos industriales." },
        { name: "Sierra caladora", desc: "Cortes curvos y detallados." }
      ]
    },
    {
      name: "Sistemas Ligeros",
      img: ligerosIcon,
      products: [
        { name: "Casetón 15x20x40", desc: "Aligeramiento de losas." },
        { name: "Casetón 7x20x40", desc: "Reducción de peso estructural." },
        { name: "Casetón 10x20x40", desc: "Sistema constructivo ligero." },
        { name: "Casetón 25x20x40", desc: "Mayor capacidad estructural." },
        { name: "Postes metálicos", desc: "Estructura para tablaroca." },
        { name: "Canal de carga", desc: "Soporte estructural." },
        { name: "Canal de amarre", desc: "Refuerzo del sistema." },
        { name: "Cinta de papel", desc: "Juntas limpias en tablaroca." },
        { name: "Perfacinta", desc: "Refuerzo para uniones." },
        { name: "Ángulos", desc: "Protección de esquinas." },
        { name: "Tablaroca", desc: "Sistema de muros ligeros." },
        { name: "Paneles Durock", desc: "Uso exterior e interior." },
        { name: "Tablaroca antihumedad", desc: "Ideal para baños y cocinas." },
        { name: "Redimix", desc: "Pasta lista para juntas." },
        { name: "Pijas negras", desc: "Fijación para tablaroca." },
        { name: "Pijas framer", desc: "Fijación estructural." }
      ]
    },
    {
      name: "Plomería",
      img: plomeriaIcon,
      products: [
        { name: "TuboPlus: Codos", desc: "Conexión hidráulica durable." },
        { name: "Coples", desc: "Unión de tubería." },
        { name: "Tubos", desc: "Conducción de agua." },
        { name: "Conectores macho", desc: "Transición de rosca." },
        { name: "Conectores hembra", desc: "Conexión segura." },
        { name: "Termofusora", desc: "Soldadura de tubería." },
        { name: "Codo pipa", desc: "Cambio de dirección." },
        { name: "Válvulas", desc: "Control de flujo." },
        { name: "Tapón", desc: "Cierre de línea." }
      ]
    },
    {
  name: "Epóxicos",
  img: null,
  products: [
    { name: "ACRIL TECHO GREEN POWER", desc: "Recubrimiento elastomérico acrílico impermeable con microesferas, alta resistencia al intemperismo y excelente reflectividad térmica." },
    { name: "Emulsika + Primer", desc: "Emulsión asfáltica base agua lista para usar, ideal como primario en sistemas de impermeabilización." },
    { name: "Emulsika+ MX", desc: "Emulsión asfáltica de fácil aplicación en frío, secado rápido y excelente adherencia." },
    { name: "Igol Infiltración", desc: "Impermeabilizante integral que reduce eflorescencia y salitre en morteros y concretos." },
    { name: "Sanisil", desc: "Sellador siliconado con fungicidas, resistente al moho y hongos para juntas sanitarias." },
    { name: "Sika AnchorFix -S", desc: "Anclaje químico de alto desempeño con resistencia superior a taquetes tradicionales." },
    { name: "Sika AnchorFix 3001", desc: "Anclaje estructural libre de estireno para varillas de gran diámetro." },
    { name: "Sika Chapdur", desc: "Endurecedor mineral para pisos de concreto con alta resistencia al impacto y desgaste." },
    { name: "Sika CuraSellador STD", desc: "Compuesto de curado que evita el resecamiento prematuro del concreto." },
    { name: "Sika Desmoldante M", desc: "Desmoldante base agua que mejora acabados y prolonga la vida de la cimbra." },
    { name: "SIKA FIBER", desc: "Fibra de polipropileno para refuerzo secundario del concreto, reduce fisuración." },
    { name: "Sika Level 125", desc: "Mortero autonivelante de rápido secado para nivelación de pisos interiores." },
    { name: "SIKA LEVEL 200 RESIDENCIAL", desc: "Autonivelante cementoso para nivelaciones residenciales de rápido endurecimiento." },
    { name: "Sika Manto (SikaShield)", desc: "Impermeabilizante prefabricado que mejora el acabado y oculta imperfecciones." },
    { name: "Sika MonoTop 412 S MiniPack", desc: "Mortero estructural para reparación de concreto en presentación práctica." },
    { name: "SIKA RESANA YA!", desc: "Resanador acrílico flexible, ligero y de baja contracción para interiores y exteriores." },
    { name: "Sika Rugasol S", desc: "Retardante superficial para lograr concreto con acabado lavado." },
    { name: "Sika Tela", desc: "Refuerzo textil para sistemas de impermeabilización acrílicos." },
    { name: "Sika Tela Reforzada", desc: "Tela de alta resistencia para refuerzo estructural en impermeabilización." },
    { name: "SikaBond Construction Adhesive", desc: "Adhesivo de alta adherencia para múltiples materiales de construcción." },
    { name: "SIKACERAM BA PORCELANATO", desc: "Adhesivo cementoso modificado para colocación de porcelanato." },
    { name: "SIKACRETE - 950 DP", desc: "Aditivo impermeabilizante que mejora durabilidad y resistencia del concreto." },
    { name: "Sikadur 32 Gel", desc: "Adhesivo epóxico estructural tixotrópico de alta resistencia." },
    { name: "Sikadur 51 SL", desc: "Sellador flexible para juntas de concreto con alta durabilidad." },
    { name: "Sikadur 52", desc: "Resina epóxica de baja viscosidad para inyección de grietas." },
    { name: "Sikadur Crack Repair Kit", desc: "Kit completo para reparación integral de grietas en concreto." },
    { name: "Sikadur 35 Hi-Mod LV", desc: "Adhesivo epóxico estructural de muy baja viscosidad." },
    { name: "Sikaflex -252", desc: "Sellador poliuretano de alta resistencia para aplicaciones estructurales." },
    { name: "Sikaflex 1c SL MX", desc: "Sellador autonivelante de poliuretano para juntas horizontales." },
    { name: "Sikaflex 2c NS EZ Mix", desc: "Sellador de poliuretano bicomponente de alta elasticidad." },
    { name: "Sikaflex 2c SL", desc: "Sellador autonivelante resistente a combustibles y químicos." },
    { name: "Sikaflex Pro-3", desc: "Sellador profesional con alta resistencia mecánica y química." },
    { name: "Sikafloor -160", desc: "Imprimante epóxico de baja viscosidad para pisos industriales." },
    { name: "SIKAFLOOR 161", desc: "Resina epóxica económica y libre de solventes." },
    { name: "Sikafloor Uretano Premium", desc: "Recubrimiento protector para exteriores con alta durabilidad." },
    { name: "Sikagard 550W Elastocolor", desc: "Recubrimiento elastomérico para protección de fachadas." },
    { name: "Sikagard 552W Primer", desc: "Primario sellador base agua para sistemas de recubrimiento." },
    { name: "SIKAGARD ANTIACIDO MX", desc: "Recubrimiento epóxico novolac de alta resistencia química." },
    { name: "Sikagard 62", desc: "Recubrimiento epóxico sanitario de altos sólidos." },
    { name: "Sikaguard 71 W", desc: "Hidrofugante base agua que permite respiración del sustrato." },
    { name: "Sikalastic 1 C", desc: "Mortero impermeabilizante flexible monocomponente." },
    { name: "SIKALASTIC 152", desc: "Mortero impermeable bicomponente de alta flexibilidad." },
    { name: "Sikalastic 560", desc: "Impermeabilizante líquido resistente a rayos UV." },
    { name: "Sikalastic 612", desc: "Impermeabilizante elástico monocomponente aplicable en frío." },
    { name: "Sikalite", desc: "Aditivo impermeabilizante integral para concreto." },
    { name: "SIKAMENT-100", desc: "Superplastificante acelerante de resistencias." },
    { name: "SIKASIL AC", desc: "Sellador de silicón acético para vidrios y aluminio." },
    { name: "SIKASIL C", desc: "Sellador de silicón neutro con fungicidas." },
    { name: "SikaTop 111-1", desc: "Mortero autonivelante de dos componentes." },
    { name: "SikaTop 122", desc: "Mortero estructural de alta resistencia a abrasión." },
    { name: "SikaTop Armatec 110 EpoCem", desc: "Puente de adherencia y protección anticorrosiva." }
  ]
},
{
  name: "Impermeabilizantes",
  img: null,
  products: [
    // THERMOTEK
    {
      name: "Thermotek 5 Años Blanco 19 L",
      desc: "Impermeabilizante acrílico elastomérico color blanco, con excelente reflectividad solar y protección por 5 años."
    },
    {
      name: "Thermotek 5 Años Terracota 19 L",
      desc: "Impermeabilizante acrílico elastomérico color terracota, ideal para techos con acabado estético y durabilidad de 5 años."
    },
    {
      name: "Thermotek 7 Años Azul 19 L",
      desc: "Impermeabilizante acrílico premium de alta elasticidad y resistencia, con protección garantizada por 7 años."
    },
    {
      name: "Cemento Plástico Thermotek Galón",
      desc: "Sellador impermeable flexible para grietas y juntas, excelente adherencia sobre concreto y losas."
    },
    {
      name: "Sellador Thermotek Galón",
      desc: "Sellador acrílico que prepara la superficie, mejora adherencia y prolonga la vida del impermeabilizante."
    },
    {
      name: "Sellador Thermotek Cubeta",
      desc: "Sellador acrílico base agua en presentación profesional para grandes superficies."
    },
    {
      name: "Cepillo de Ixtle",
      desc: "Herramienta tradicional para aplicación uniforme de impermeabilizantes y selladores."
    },
    {
      name: "Malla de Refuerzo",
      desc: "Malla sintética para reforzar puntos críticos, juntas y grietas en sistemas de impermeabilización."
    },

    // IMPAC
    {
      name: "Impac 5 Años Blanco 19 L",
      desc: "Impermeabilizante acrílico elastomérico base agua con protección confiable por 5 años."
    },
    {
      name: "Impac 7 Años Blanco 19 L",
      desc: "Impermeabilizante acrílico de alto desempeño con mayor elasticidad y durabilidad de 7 años."
    },
    {
      name: "Impac Emulsión Asfáltica Afibratada 19 L",
      desc: "Emulsión asfáltica reforzada con fibras, ideal para impermeabilización y mantenimiento de techos."
    },
    {
      name: "Sellador Impac Galón",
      desc: "Sellador base agua que sella poros y mejora el rendimiento del impermeabilizante."
    },
    {
      name: "Sellador Impac Cubeta",
      desc: "Sellador acrílico en presentación de alto rendimiento para aplicaciones extensivas."
    },
    {
      name: "Cepillo de Ixtle Impac",
      desc: "Cepillo resistente para aplicación controlada de impermeabilizantes asfálticos y acrílicos."
    },
    {
      name: "Malla de Refuerzo Impac",
      desc: "Malla de refuerzo para zonas críticas que evita filtraciones y fisuras."
    }
  ]
}


  ];

  return (
    <>
      <Navbar />
      <main className="servicios-page">
        <section className="hero-servicios">
          <div className="hero-content">
            <h1>Nuestros Servicios</h1>
            <p>Soluciones completas para tu obra, con calidad y rapidez.</p>
          </div>
        </section>

        <section className="servicios-intro" style={{ backgroundImage: `url(${heroBg})` }}>
          <div className="overlay">
            <h2>Materiales y soluciones para cada proyecto</h2>
            <p>Desde acero y polvos hasta herramientas y sistemas ligeros.</p>
          </div>
        </section>

        {categories.map(cat => (
          <section className="category-section" key={cat.name}>
            <div className="category-content">
              {cat.img && <img src={cat.img} alt={cat.name} className="category-icon" />}
              <h2 className="category-title">{cat.name}</h2>

              <div className="product-cards">
                {cat.products.map((p, i) => (
                  <div className="product-card" key={i}>
                    <div className="product-name">{p.name}</div>
                    <div className="product-desc">{p.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </main>
    </>
  );
}

export default Servicios;
