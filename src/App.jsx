import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header'
import FilmsInfo from './components/FilmsInfo'
import Button from './components/Button/Button'
// import { useState } from 'react'
import { filmsInfo, numbers } from './data'


export default function App() {
  const [contentType, setContentType] = useState(null)

  // console.log('App Component Render')

  function handleClick(type) {
    // console.log('кнопка нажата!', type)
    setContentType(type)
    // console.log(content)
  }

  let tabContent = null
  if (contentType) {
    tabContent = <p>{numbers[contentType]}</p>
  } else {
    tabContent = <p>Нажми на кнопку - получишь результат</p>
  }

  return (
    <div>
      <Header/>
      <main>
        <section>
          <h3>Информация о сайте</h3>
          <ul>
            {filmsInfo.map(filmInfo => <FilmsInfo {... filmInfo}/>)}
            {/* <FilmsInfo 
            title={filmsInfo[0].title} 
            description={filmsInfo[0].description}
            />
            <FilmsInfo {... filmsInfo[1]}/>
            <FilmsInfo {... filmsInfo[2]}/>
            <FilmsInfo {... filmsInfo[3]}/>
            <FilmsInfo {... filmsInfo[4]}/> */}
            
          </ul>
        </section>
        <section>
          <h3>Дополнительная информация</h3>
          <Button 
            isActive={contentType == 'one'} 
            onClick={() => handleClick('one')}
          >
            Раз
          </Button>

          <Button
            isActive={contentType == 'two'}
            onClick={() => handleClick('two')}
          >
            Два
          </Button>

          <Button 
            isActive={contentType == 'three'}
            onClick={() => handleClick('three')}
          >
            Три
          </Button>


          {/* Вариант 1 - тернарный оператор */}
          {/* { contentType ? (
            <p>{numbers[contentType]}</p>
          ) : (
            <div>Нажми на кнопку</div>
          )} */}

          {/* Вариант 2 */}
          {/* {!contentType ? <p>Нажми на кнопку</p> : null}
          {contentType ? <p>{numbers[contentType]}</p> : null} */}

          {/* Вариант 3 */}
          {/* {!contentType && <p>Нажми на кнопку</p>}
          {contentType && <p>{numbers[contentType]}</p>} */}

          {/* Вариант 4 */}
          {tabContent}

          
        </section>
      </main>  
    </div>
  )
}
