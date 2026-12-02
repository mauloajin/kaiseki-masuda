import content from "./content.json";
export default function Home(){return <>{content.schema.map((s,i)=><script key={i} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(s)}}/>)}<div dangerouslySetInnerHTML={{__html:content.html}}/></>}
