import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';

// ✅ Import standalone component instead of declaring it
import { GameComponent } from './components/game/game.component';

@NgModule({
  imports: [
    BrowserModule,
    AppComponent,  // ✅ imported, not declared
    GameComponent  // ✅ imported, not declared
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
