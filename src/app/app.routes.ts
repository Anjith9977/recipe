import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { ContactComponent } from './contact/contact.component';
import { AboutComponent } from './about/about.component';
import { LoginComponent } from './login/login.component';
import { ProfileComponent } from './profile/profile.component';
import { RecipesComponent } from './recipes/recipes.component';
import { RegisterComponent } from './register/register.component';
import { SavedRecipesComponent } from './saved-recipes/saved-recipes.component';
import { ViewRecipesComponent } from './view-recipes/view-recipes.component';
import { PnfComponent } from './pnf/pnf.component';

export const routes: Routes = [
    //lazy load admin module
    {path:'admin',loadChildren:()=>import('./admin/admin.module').then(m=>m.AdminModule)},
    { path: "", component: HomeComponent, title: "Home" },
    { path: "contact", component: ContactComponent, title: "Contact" },
    { path: "about", component: AboutComponent, title: "About" },
    { path: "login", component: LoginComponent, title: "Login" },
    { path: "profile", component: ProfileComponent, title: "Profile" },
    { path: "recipes", component: RecipesComponent, title: "Recipes" },
    { path: "register", component: RegisterComponent, title: "Register" },
    { path: "savedRecipes", component: SavedRecipesComponent, title: "Saved-Recipes" },
    { path: "view/recipe/:id", component: ViewRecipesComponent, title: "View-Recipe" },
    { path: "**", component: PnfComponent, title: "Page Not Found" }
    
];
