import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IHeroes } from './heroes/heroes';
import { HeroesService } from './heroes/heroes.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  titulo: string = 'Dragon Ball';
  heroes: IHeroes[] = [];
  listFilter: string = '';
  razaSeleccionada: string = 'Todas';
  razas: string[] = ['Todas', 'Saiyan', 'Human', 'Namekian', 'Frieza Race', 'Android', 'Majin', 'God', 'Angel', 'Jiren Race', 'Nucleico benigno', 'Desconocida'];
  pagina: number = 1;
  totalPaginas: number = 1;
  totalPersonajes: number = 0;
  cargando: boolean = false;
  error: string = '';
  sinConexion: boolean = !navigator.onLine;
  personajeSeleccionado: IHeroes | null = null;
  instalacionPendiente: any = null;

  constructor(
    private heroesService: HeroesService,
    private changeDetector: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.cargarHeroes();
    window.addEventListener('online', () => {
      this.sinConexion = false;
      this.changeDetector.detectChanges();
    });
    window.addEventListener('offline', () => {
      this.sinConexion = true;
      this.changeDetector.detectChanges();
    });
    window.addEventListener('beforeinstallprompt', (event: Event) => {
      event.preventDefault();
      this.instalacionPendiente = event;
      this.changeDetector.detectChanges();
    });
  }

  cargarHeroes(pagina: number = 1): void {
    this.cargando = true;
    this.error = '';
    this.heroesService.obtenerHeroes(pagina).subscribe({
      next: (respuesta) => {
        this.heroes = respuesta.items;
        this.pagina = respuesta.meta.currentPage;
        this.totalPaginas = respuesta.meta.totalPages;
        this.totalPersonajes = respuesta.meta.totalItems;
        this.cargando = false;
        this.changeDetector.detectChanges();
      },
      error: () => {
        this.error = this.sinConexion
          ? 'No hay conexión. Se mostrarán los personajes guardados cuando estén disponibles.'
          : 'No pudimos obtener los personajes. Revisa tu conexión e inténtalo de nuevo.';
        this.cargando = false;
        this.changeDetector.detectChanges();
      },
    });
  }

  cambiarPagina(pagina: number): void {
    if (pagina >= 1 && pagina <= this.totalPaginas) this.cargarHeroes(pagina);
  }

  mostrarDetalle(hero: IHeroes): void {
    this.personajeSeleccionado = hero;
  }

  cerrarDetalle(): void {
    this.personajeSeleccionado = null;
  }

  instalarAplicacion(): void {
    if (!this.instalacionPendiente) return;
    this.instalacionPendiente.prompt();
    this.instalacionPendiente = null;
  }
}
