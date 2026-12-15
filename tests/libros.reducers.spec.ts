import '@angular/compiler';
import { LibrosActions } from '../src/app/store/libros.actions';
import { favoritosFeature, lecturaFeature } from '../src/app/store/libros.reducers';

const libro = { id: 1, titulo: 'Popol Vuh', autor: 'Anónimo' };

describe('Reducer de favoritos', () => {
  const inicial = { libros: [] };

  it('agrega un favorito', () => {
    const estado = favoritosFeature.reducer(inicial, LibrosActions.agregarFavorito({ libro }));
    expect(estado.libros).toEqual([libro]);
  });

  it('no repite un favorito', () => {
    const estado = favoritosFeature.reducer({ libros: [libro] }, LibrosActions.agregarFavorito({ libro }));
    expect(estado.libros.length).toBe(1);
  });

  it('no muta el estado anterior', () => {
    favoritosFeature.reducer(inicial, LibrosActions.agregarFavorito({ libro }));
    expect(inicial.libros.length).toBe(0);
  });
});

describe('Reducer de lectura', () => {
  it('agrega el libro al leer ahora', () => {
    const estado = lecturaFeature.reducer({ libros: [] }, LibrosActions.leerAhora({ libro }));
    expect(estado.libros).toEqual([libro]);
  });
});
