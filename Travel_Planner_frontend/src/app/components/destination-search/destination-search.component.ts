import { Component, OnInit } from '@angular/core';
import { DestinationService } from '../../services/destination.service';
import { FormsModule } from '@angular/forms'; // ✅ à importer pour ngModel
import { CommonModule } from '@angular/common';
import { WeatherService } from '../../services/weather.service';
import { FavoriService } from '../../services/favori.service';
import { TokenStorageService } from '../../services/token-storage.service';

@Component({
  selector: 'app-destination-search',
  imports: [CommonModule, FormsModule], // ✅ ajoute FormsModule ici
  templateUrl: './destination-search.component.html',
  styleUrl: './destination-search.component.css',
})
export class DestinationSearchComponent implements OnInit {
  query = '';
  results: any[] = [];
  errorMsg = '';
  countries: any[] = [];
  selectedCountry: string = '';
  countryDetails: any = null;

  selectedCountryMeteo: any = null;
  weather: any = null;

  showCostForm = false;
  estimatedCost: number | null = null;

  travelData = {
    days: 1,
    people: 1,
    accommodation: 'standard',
    transport: 'bus',
    travelType: 'relax'
  };

    destinations: any[] = []; // ton tableau de destinations


  // Prix moyens
  accommodationPrices: any = {
    budget: 30,
    standard: 60,
    luxury: 120
  };

  transportPrices: any = {
    bus: 20,
    train: 50,
    plane: 200
  };

  travelTypeMultiplier: any = {
    relax: 1,
    aventure: 1.2,
    culture: 1.1
  };

  regionMultiplier: any = {
    Europe: 1,
    Asia: 0.9,
    Africa: 0.8,
    Americas: 1.1,
    Oceania: 1.3
  };


  constructor(
    private destinationService: DestinationService,
    private weatherService: WeatherService,
    private favoriService: FavoriService,
    private tokenStorage: TokenStorageService
  ) {}

  ngOnInit(): void {
    this.destinationService.getAllCountries().subscribe({
      next: (data) => (this.countries = data),
      error: (err) => console.error(err),
    });
  }

  search() {
    if (!this.query.trim()) return;

    this.destinationService.searchDestination(this.query).subscribe({
      next: (res) => {
        this.results = Array.isArray(res) ? res : [];
        this.destinations = this.results; // <-- Ajouter cette ligne

        this.errorMsg = this.results.length ? '' : 'Aucun résultat trouvé.';
      },
      error: () => (this.errorMsg = 'Erreur lors de la recherche.'),
    });
  }

  onCountrySelect() {
    if (this.selectedCountry) {
      this.destinationService
        .searchDestination(this.selectedCountry)
        .subscribe({
          next: (data) => (this.countryDetails = data[0]),
          error: (err) => console.error(err),
        });
    }
  }

  selectCountry(country: any) {
    this.selectedCountryMeteo = country;
    const city = country.capital?.[0];
    if (city) {
      this.weatherService.getWeather(city).subscribe({
        next: (res) => (this.weather = res),
        error: () => (this.weather = null),
      });
    }
  }

  calculateCost() {
    if (!this.countryDetails) return;

    const { days, people, accommodation, transport, travelType } = this.travelData;
    const region = this.countryDetails.region || 'Europe';

    const costAccommodation = this.accommodationPrices[accommodation] * days * people;
    const costTransport = this.transportPrices[transport] * people;

    let baseCost = costAccommodation + costTransport;

    // Multiplieur selon le type de voyage et la région
    baseCost *= this.travelTypeMultiplier[travelType] * (this.regionMultiplier[region] || 1);

    // Si météo extrême, on peut ajouter un petit surcoût
    if (this.weather) {
      const temp = this.weather.main.temp;
      if (temp > 35 || temp < 5) {
        baseCost *= 1.1; // +10% si très chaud/froid
      }
    }

    this.estimatedCost = Math.round(baseCost);
  }

 toggleCostForm() {
  this.showCostForm = !this.showCostForm;

  if (!this.showCostForm) {
    this.estimatedCost = null; // cache le résultat
    // Réinitialiser les champs du formulaire si nécessaire
    this.travelData = {
      days: 1,
      people: 1,
      accommodation: 'standard',
      transport: 'bus',
      travelType: 'relax'
    };
  }
}


 addToFavoris(dest: any): void {
    const user = this.tokenStorage.getUser();
    if (!user) {
      alert('Vous devez être connecté pour ajouter aux favoris.');
      return;
    }

    const favori = {
      id: dest.id ,
     destinationNom: dest.name.common,  // nom de la destination
    destinationPays: dest.region,      // pays ou région
    imageUrl: dest.flags?.png,         // image
    utilisateurId: user.id
    };

    this.favoriService.addFavori(favori).subscribe({
      next: () => alert('Destination ajoutée aux favoris !'),
      error: (err) => console.error(err)
    });
  }


}