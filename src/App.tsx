/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Link, Route, Switch } from "wouter";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import Centres from "./pages/Centres";
import Services from "./pages/Services";
import About from "./pages/About";
import AdminDashboard from "./admin/AdminDashboard";
import { Incubation, Events, Media, Resources } from "./pages/Placeholders";
import { Repository } from "./pages/Repository";
import { SuccessStories } from "./pages/SuccessStories";
import { Contact } from "./pages/Contact";
import { Privacy } from "./pages/Privacy";
import { AccessibilityStatement } from "./pages/Accessibility";
import { SiteMap } from "./pages/Sitemap";

function Layout(props: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-gray-50">
      <Navbar />
      <main className="flex-grow">
        {props.children}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Switch>
      <Route path="/admin" component={AdminDashboard} />
      
      <Route>
        <Layout>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/about" component={About} />
            <Route path="/services" component={Services} />
            <Route path="/centres" component={Centres} />
            <Route path="/incubation" component={Incubation} />
            <Route path="/success-stories" component={SuccessStories} />
            <Route path="/repository" component={Repository} />
            <Route path="/events" component={Events} />
            <Route path="/media" component={Media} />
            <Route path="/resources" component={Resources} />
            <Route path="/contact" component={Contact} />
            <Route path="/privacy" component={Privacy} />
            <Route path="/accessibility" component={AccessibilityStatement} />
            <Route path="/sitemap" component={SiteMap} />
            <Route>404 Not Found</Route>
          </Switch>
        </Layout>
      </Route>
    </Switch>
  );
}

