import {NgModule} from "@angular/core";
import {IonicModule} from "@ionic/angular";
import{DashboardComponent} from "./features/dashboard/dashboard.component";
import{MetricComponent} from "./components/metric/metric.component";
import {CommonModule} from "@angular/common";

@NgModule({
  declarations: [DashboardComponent, MetricComponent],
  imports: [CommonModule, IonicModule],
  exports: [DashboardComponent, MetricComponent]

})

export class ComponentsModule{};





