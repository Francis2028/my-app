'use client';
import AboutPageServerSideComponent from "../server-side-component/about-page-ui";
import { useState } from "react";

export default function About() {
    const [count, setCount] = useState(0);
    
  return (
    <div>
        <h1>About Page</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit magni perferendis aut officiis vel a qui accusantium obcaecati, quaerat dolorum distinctio iure architecto quis dolores incidunt eius nemo sed odio veritatis et corrupti, doloribus consequatur dignissimos. Dolore sit, repellat et unde est, suscipit perspiciatis, atque natus dolorem aliquam iusto tempore.</p>
        <AboutPageServerSideComponent />
    </div>
  );
}
