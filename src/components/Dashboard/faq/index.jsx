import Navbar from "../components/Navbar";
import Heading from "../components/heading";
import FaqList from "./components/FaqList";

export default function FaqPage(){
    return(
        <> 
            <Navbar /> 

             <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40">
                <div className="container">
                    <div className="az-content-body pd-lg-l-40 d-flex flex-column">
            
                        <Heading title="Faq Posts" />

                        <a style={{width: "100%", textAlign: "right", paddingBottom: "30px"}} href="/dashboard/faq/add">Add new post</a>

                        <FaqList />
                        
                    </div> 
                </div> 
            </div> 
       </>
    )
}