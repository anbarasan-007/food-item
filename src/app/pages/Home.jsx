import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { PromoNav } from '../components/PromoNav';
import { Offers } from '../components/Offers';
import { MenuSection } from '../components/MenuSection';
import { InfoSection } from '../components/InfoSection';
import { MapSection } from '../components/MapSection';
import { Reviews } from '../components/Reviews';
import { SimilarRestaurants } from '../components/SimilarRestaurants';
import { Footer } from '../components/Footer';
// Data for menu sections
const BURGERS = [
    { id: 1, name: "Royal Cheese Burger with extra Fries", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks", price: "23.10", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=500" },
    { id: 2, name: "The classics for 3", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks", price: "23.10", image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=500" },
    { id: 3, name: "The classics for 3", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks", price: "23.10", image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&q=80&w=500" },
    { id: 4, name: "The classics for 3", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks", price: "23.10", image: "https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?auto=format&fit=crop&q=80&w=500" },
    { id: 5, name: "The classics for 3", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks", price: "23.10", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=500" },
    { id: 6, name: "The classics for 3", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks", price: "23.10", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=500" }
];
const FRIES = [
    { id: 7, name: "Royal Cheese Burger with extra Fries", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium", price: "23.10", image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&q=80&w=500" },
    { id: 8, name: "The classics for 3", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium", price: "23.10", image: "https://images.unsplash.com/photo-1541592106381-b31e9671c375?auto=format&fit=crop&q=80&w=500" },
    { id: 9, name: "The classics for 3", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium", price: "23.10", image: "https://images.unsplash.com/photo-1585109649139-3668018951a7?auto=format&fit=crop&q=80&w=500" },
    { id: 10, name: "The classics for 3", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium", price: "23.10", image: "https://images.unsplash.com/photo-1606755456863-12906c641b65?auto=format&fit=crop&q=80&w=500" },
    { id: 11, name: "The classics for 3", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium", price: "23.10", image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=500" },
    { id: 12, name: "The classics for 3", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium", price: "23.10", image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&q=80&w=500" }
];
const DRINKS = [
    { id: 13, name: "Royal Cheese Burger with extra Fries", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger", price: "23.10", image: "https://images.unsplash.com/photo-1574706226623-e5cc0da928c6?auto=format&fit=crop&q=80&w=500" },
    { id: 14, name: "The classics for 3", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger", price: "23.10", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=500" },
    { id: 15, name: "The classics for 3", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger", price: "23.10", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=500" },
    { id: 16, name: "The classics for 3", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger", price: "23.10", image: "https://images.unsplash.com/photo-1596803244618-8dca66697f3b?auto=format&fit=crop&q=80&w=500" },
    { id: 17, name: "The classics for 3", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger", price: "23.10", image: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?auto=format&fit=crop&q=80&w=500" },
    { id: 18, name: "The classics for 3", description: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger", price: "23.10", image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&q=80&w=500" }
];
export default function Home() {
    return (<div className="bg-background min-h-screen pb-16">
      <Navbar />
      <Hero />
      <PromoNav />
      <Offers />
      <MenuSection title="Burgers" products={BURGERS}/>
      <MenuSection title="Fries" products={FRIES}/>
      <MenuSection title="Cold Drinks" products={DRINKS}/>
      <InfoSection />
      <MapSection />
      <Reviews />
      <SimilarRestaurants />
      <Footer />
    </div>);
}
