import { InvestmentService } from './../investment.service';
import { CurrencyPipe } from '@angular/common';
import { Component, computed } from '@angular/core';

@Component({
  selector: 'app-investment-results',
  templateUrl: './investment-results.component.html',
  styleUrl: './investment-results.component.css',
  standalone: false
})
export class InvestmentResultsComponent {

  constructor(private investmentService: InvestmentService) { }

  results = computed(() => this.investmentService.resultData());
}
