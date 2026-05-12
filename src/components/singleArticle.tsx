import { Col, Card, Button } from 'react-bootstrap'
import type { Result } from './interfaces/primaryLink'
interface ArticleObj{
    Obj:Result
}

const singleArticle=(props:ArticleObj)=>{
 return (
    <Col>
      <Card>
        <Card.Img
          variant="top"
          src={props.Obj.image_url}
        />
        <Card.Body>
          <Card.Title>
            {props.Obj.title}
          </Card.Title>
          <Card.Text>
            {props.Obj.summary}
          </Card.Text>
          <div className='justify-content-between'>
            <Date>{props.Obj.published_at}</Date>
          <Button variant="primary">See Article</Button></div>
        </Card.Body>
      </Card>
    </Col>
  )
}
export default singleArticle