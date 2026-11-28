export interface IHeroes {
  id: number;
  imagen: string;
  nombre: string;
  description: string;
  race: string;
  gender: string;
  ki: string;
  maxKi: string;
  affiliation: string;
}

export interface IHeroesResponse {
  items: IHeroes[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
  links: { first: string; previous: string; next: string; last: string };
}
