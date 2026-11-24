/**
 * Local stand-in for the abandoned `@agm/core` (Google Maps) package, which is not compatible with Angular >= 16.
 * It is only referenced by two template demo dashboards ("default" and "crm-dashboard").
 * The map elements are accepted by the template compiler but render nothing. For real maps, switch those two
 * dashboards to `@angular/google-maps`.
 */
import { Component, Directive, Input, ModuleWithProviders, NgModule } from '@angular/core';

export interface LazyMapsAPILoaderConfigLiteral { apiKey?: string; [key: string]: any; }

@Component({ selector: 'agm-map', template: `<ng-content></ng-content>`, styles: [`:host { display: block; }`] })
export class AgmMap {
  @Input() latitude: number; @Input() longitude: number; @Input() zoom: number;
  @Input() styles: any; @Input() disableDefaultUI: boolean; @Input() zoomControl: boolean;
  @Input() scrollwheel: boolean; @Input() mapTypeControl: boolean; @Input() streetViewControl: boolean;
  @Input() fullscreenControl: boolean; @Input() draggable: boolean;
}

@Directive({ selector: 'agm-marker' })
export class AgmMarker {
  @Input() latitude: number; @Input() longitude: number; @Input() label: any; @Input() iconUrl: any;
  @Input() markerDraggable: boolean; @Input() title: string;
}

@Component({ selector: 'agm-info-window', template: `<ng-content></ng-content>`, styles: [`:host { display: block; }`] })
export class AgmInfoWindow {
  @Input() isOpen: boolean;
  @Input() latitude: number;
  @Input() longitude: number;
}

@NgModule({ declarations: [AgmMap, AgmMarker, AgmInfoWindow], exports: [AgmMap, AgmMarker, AgmInfoWindow] })
export class AgmCoreModule {
  static forRoot(_config?: LazyMapsAPILoaderConfigLiteral): ModuleWithProviders<AgmCoreModule> {
    return { ngModule: AgmCoreModule };
  }
}
