import { useState, useEffect } from "react"
import type {Result } from "./interfaces/primaryLink"
import SingleArticle from "./singleArticle"
import { Container,Row } from "react-bootstrap"

const ApiCall = function(){
const [articles,setArticles]=useState<Result[]>([])
const callOfApi=()=>{
fetch("https://api.spaceflightnewsapi.net/v4/articles")
.then((response)=>{if(response.ok){return response.json()} else{throw new Error(response.status.toString())}})
.then((data)=>{ console.log("API Request andata a buon fine!") 
    setArticles(data.results)})
.catch((err)=>{console.log("errore nella response:", err)})
}
useEffect(()=>{callOfApi()},[])
return(
    <>
     <Container>
      <Row xs={1} md={2} lg={4} className="g-3">
        {articles.map((article) => {
          return <SingleArticle Obj={article} key={article.id} />
        })}
      </Row>
    </Container>
    </>
)
}
export default ApiCall