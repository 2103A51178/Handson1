import Subscribe from "./Subscribe";
 
 
 
export function Netflixparent(){
    return(
        <>
            <h2> NetFlix Parent components</h2>
            <Subscribe buttonName="Subscribe" userName="Surya"/>
                <h2>I'm children Prop</h2>

            <Subscribe buttonName="Get Started" userName="Pritam"/>
            
 
           
           
        </>
    )
}