import { Pipe, PipeTransform } from '@angular/core';
import { IHeroes } from './heroes';

@Pipe({ name: 'heroesFilter', standalone: false })
export class HeroesFilterPipe implements PipeTransform {
  transform(value: IHeroes[], nombre: string, raza: string = 'Todas'): IHeroes[] {
    const filtro = nombre ? nombre.toLocaleLowerCase().trim() : '';
    return (value || []).filter((hero) => {
      const coincideNombre = !filtro || hero.nombre.toLocaleLowerCase().includes(filtro);
      const coincideRaza = raza === 'Todas' || hero.race === raza;
      return coincideNombre && coincideRaza;
    });
  }
}
