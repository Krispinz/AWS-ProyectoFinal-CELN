import React, { useContext } from 'react';
import { AuthContext } from '../components/AuthContext';
import './Catalog.css';

function Catalog() {
  const { usuario } = useContext(AuthContext);

  return (
    <div className="catalogo-contenedor">
      <h1 className="catalogo-titulo">Catálogo de Productos</h1>

      {usuario ? (
        <p className="catalogo-bienvenida">¡Hola {usuario.nombre}, aquí puedes explorar nuestros productos!</p>
      ) : (
        <p className="catalogo-bienvenida">¡Explora nuestro catálogo y descubre productos que mejorarán tu estilo de vida!</p>
      )}

      <div className="catalogo-grid">
        <div className="producto-card">
          <img src="https://cdn.omnilife.com/public/uploads/images/products/detail/mex/es_new/2350430/2350430_mezclado.png" alt="Omniplus Dramatizado" />
          <h3>Omniplus</h3>
          <p>
            ¡Nuestro producto estrella!
            <h5>Beneficios</h5>
            Fortalece tus días y acompáñalos con la combinación única de nutrientes y extractos herbales que contiene OMNIPLUS. Disfrútalo a cualquier hora del día.
            <h5>Usos recomendados</h5>
            Realiza un estilo de vida saludable, que incluya una dieta completa, balanceada, suficiente, adecuada, la práctica de actividad física regular, descanso e hidratación adecuados.
            <h5>Ingredientes</h5>
            Sabor a frutas (manzana, papaya, naranja, piña, uva), vitamina A, complejo B: tiamina B1, riboflavina B2, niacina B3, ácido pantoténico B5, piridoxina B6, biotina y cianocobalamina B12, vitaminas D y E, minerales: calcio, cobre, magnesio, manganeso, selenio, yodo y zinc, además de gel de sábila (aloe vera), extractos de schisandra, nuez de cola, guaraná, kelp, espirulina, chlorella, trigo, suma y manzanilla. Con endulzantes de origen natural, extracto de fruto del monje y estevia.
          </p>
        </div>

        <div className="producto-card">
          <img src="https://cdn.omnilife.com/public/uploads/images/products/detail/mex/es_new/2075722/2075722_mezclado.png" alt="Magnus Supreme" />
          <h3>Magnus Supreme</h3>
          <p>
            ¡Haz tu día a día con mayor energía!
            <h5>Beneficios</h5>
            Complementa tu alimentación con Magnus , ese extra que te acompaña en tus actividades.
            <h5>Usos recomendados</h5>
            Realiza un estilo de vida saludable, que incluya una dieta completa, balanceada, suficiente, adecuada, la práctica de actividad física regular, descanso e hidratación adecuados.
            <h5>Ingredientes</h5>
            Vitaminas del complejo B: tiamina B1, riboflavina B2, niacina B3, ácido pantoténico B5, piridoxina B6, ácido fólico B9, cobalamina B12, vitaminas C y E, aminoácidos como taurina,  glicina y fenilalanina, además de minerales: zinc, cobre y cromo, además de cafeína.Con endulzante de origen natural, estevia.</p>
        </div>

        <div className="producto-card">
          <img src="https://cdn.omnilife.com/public/uploads/images/products/detail/mex/es_new/2603201/2603201_Caja_sobre.png" alt="Producto 3" />
          <h3>Power Maker</h3>
          <p>
            ¿Te gustaría entrenar o hacer ejercicio?
            <h5>Beneficios</h5>
            Complementa tu actividad física con tu suplemento favorito que contiene aminoácidos. Disfrútalo a temperatura ambiente o frio 1 hora antes de tus actividades.
            <h5>Usos recomendados</h5>
            Realiza un estilo de vida saludable, que incluya una dieta completa, balanceada, suficiente, adecuada, la práctica de actividad física regular, descanso e hidratación adecuados.
            <h5>Ingredientes</h5>
            L-Arginina, colina, glicina, vitaminas B5, C y E, minerales como el  boro, calcio, cobre, cromo y zinc. Con endulzantes de origen natural, extracto de fruto del monje y estevia.</p>
        </div>

      </div>
    </div>
  );
}

export default Catalog;