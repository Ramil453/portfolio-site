import { useEffect } from 'react'
import './App.css'
import NET from 'vanta/src/vanta.net'
import { ReactTyped } from 'react-typed'
import { motion } from 'framer-motion'
import experienceIcon from './images/icons8-google-code-50.png'
import experienceIcon2 from './images/icons8-react-48.png'
import experienceIcon3 from './images/icons8-css-50.png'
import projectIcon from './images/projectIcon.png'
import projectIcon2 from './images/projectIcon2.png'
import projectIcon3 from './images/projectIcon3.png'
import projectIcon4 from './images/projectIcon4.png'
import vk from './images/vk.png'
import tg from './images/tg.png'

function App() {

	useEffect(() => {
		NET({
			el: '#vanta',
			mouseControls: false,
			touchControls: false,
			gyroControls: true,
			minHeight: 200.0,
			minWidth: 200.0,
			scale: 1.0,
			scaleMobile: 1.0,
			points: 20.0,
			maxDistance: 10.0,
			spacing: 11.0,
			showDots: false,
			color: 0x3f8fff,
			backgroundColor: 0xb0e24,
		})
	}, [])

	useEffect(() => {
		var $cont = document.querySelector('.cont')
		var $elsArr = [].slice.call(document.querySelectorAll('.el'))
		var $closeBtnsArr = [].slice.call(
			document.querySelectorAll('.el__close-btn')
		)

		if ($cont) {
			setTimeout(function () {
				$cont.classList.remove('s--inactive')
			}, 200)

			$elsArr.forEach(function ($el) {
				$el.addEventListener('click', function () {
					if (this.classList.contains('s--active')) return
					$cont.classList.add('s--el-active')
					this.classList.add('s--active')
				})
			})

			$closeBtnsArr.forEach(function ($btn) {
				$btn.addEventListener('click', function (e) {
					e.stopPropagation()
					$cont.classList.remove('s--el-active')
					const activeEl = document.querySelector('.el.s--active')
					if (activeEl) {
						activeEl.classList.remove('s--active')
					}
				})
			})
		}

	}, [])

	function scrollToDown () {
		document.querySelector('.experience-title').scrollIntoView({behavior: 'smooth'})
	}

	return (
		<div className='App'>
			<div className='bg' id='vanta'></div>
			<div className='container'>
				<main className='main'>
					<div className='main-section'>
						<div className='tag-name'>
							&lt;
							<span className='light-blue roboto-mono'>
								<ReactTyped
									strings={[
										'Welcome to the portfolio website',
										'RamilMukhametgaliev',
									]}
									typeSpeed={150}
									backSpeed={100}
									loop
								/>
							</span>
							/&gt;
						</div>
						<div className='name poppins'>RAMIL MUKHAMETGALIEV</div>
						<motion.div
							className='name-description roboto-mono'
							initial={{ opacity: 0, y: 50 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.7 }}
						>
							Front-end developer & designer
						</motion.div>
						<div className='flex-wrapper'>
							<div class='mouse' onClick={scrollToDown}></div>
							<p>Scroll</p>
						</div>
					</div>

					<div className='my-experience-section'>
						<div className='title poppins experience-title'>Мой опыт</div>
						<div className='my-experience-blocks'>
							<motion.div
								className='my-experience-block'
								initial={{ opacity: 0, y: 100 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 1, delay: 0.1 }}
							>
								<div className='experience-wrapper'>
									<img
										src={experienceIcon}
										alt=''
										width={'50px'}
										height={'50px'}
									/>
									<div className='experience-block-title'>
										Software <span className='red-line'></span> <br />{' '}
										Development
									</div>
								</div>

								<div className='experience-description'>
									<span className='grey-color'> &lt;p&gt;</span>

									<div className='experience-text'>
										Есть опыт разработки в части frontend и backend.
										Используемые технологии: JavaScript, PHP
									</div>
									<span className='grey-color'>&lt;p/&gt;</span>
								</div>
							</motion.div>
							<motion.div
								className='my-experience-block'
								initial={{ opacity: 0, y: 100 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 1, delay: 0.2 }}
							>
								<div className='experience-wrapper'>
									<img
										src={experienceIcon2}
										alt=''
										width={'50px'}
										height={'50px'}
									/>
									<div className='experience-block-title'>
										Frontend Dev <span className='blue-line'></span>
										<br /> ReactJS
									</div>
								</div>
								<div className='experience-description'>
									<span className='grey-color'> &lt;p&gt;</span>

									<div className='experience-text'>
										Опыт создания сайтов на HTML, CSS и JS — более 3 лет, опыт
										разработки веб-приложений на ReactJS — 1.5 года.
									</div>
									<span className='grey-color'> &lt;p/&gt;</span>
								</div>
							</motion.div>
							<motion.div
								className='my-experience-block'
								initial={{ opacity: 0, y: 100 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 1, delay: 0.3 }}
							>
								<div className='experience-wrapper'>
									<img
										src={experienceIcon3}
										alt=''
										width={'50px'}
										height={'50px'}
									/>
									<div className='experience-block-title'>
										Web Design <span className='orange-line'></span>
										<br /> CSS3, Figma
									</div>
								</div>
								<div className='experience-description'>
									<span className='grey-color'> &lt;p&gt;</span>

									<div className='experience-text'>
										Дизайн макета делаю в приложении Figma, с помощью CSS создаю
										эффекты и анимации.
									</div>
									<span className='grey-color'> &lt;p/&gt;</span>
								</div>
							</motion.div>
						</div>
					</div>
					<div className='my-works-section'>
						<div className='title work-title'>
							Мои <br className='br' /> Работы
						</div>
						<div className='work-wrapper'>
							<div className='work-text-wrapper'>
								<motion.div
									className='work-text roboto-mono'
									initial={{ opacity: 0, y: 200 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 1 }}
								>
									Я являюсь фронтенд разработчиком более двух лет, создавая
									адаптивные и кроссбраузерные интерфейсы для веб-приложений. В
									своей работе я активно использую HTML, CSS и JavaScript для
									разработки компонентов и интерактивных элементов. Занимаюсь
									разработкой на React, что позволяет мне построить эффективные
									и масштабируемые приложения.
								</motion.div>
								<motion.div
									className='work-text roboto-mono'
									initial={{ opacity: 0, y: 200 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 1 }}
								>
									Интегрирую API, что позволяет эффективно взаимодействовать с
									сервером и обрабатывать данные. Преобразую дизайнерские макеты
									в код с помощью инструментов, таких как Figma. Регулярно
									занимаюсь рефакторингом существующего кода и исправлением
									багов, чтобы поддерживать высокие стандарты качества.
								</motion.div>
							</div>

							<motion.div
								className='react-logo-wrapper'
								initial={{ opacity: 0, y: -200 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 1 }}
							>
								<span class='react-logo'>
									<span class='nucleo'></span>
								</span>
							</motion.div>
						</div>
						<div className='my-work-projects'>
							<a
								href='https://ramil453.github.io/cars/'
								target='_blank'
								rel='noreferrer'
							>
								<motion.div
									className='project-card'
									initial={{ opacity: 0, y: 50 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 1 }}
								>
									<img
										src={projectIcon}
										alt=''
										width={'500px'}
										height={'300px'}
										className='project-img'
									/>
									<div className='project-text'>
										<div className='project-name roboto-mono'>Cars Rent</div>
										<div className='project-description roboto-mono'>
											HTML/CSS, JS
										</div>
										<div className='show roboto-mono'>View site</div>
									</div>
								</motion.div>
							</a>
							<a
								href='https://ramil453.github.io/barbershop/'
								target='_blank'
								rel='noreferrer'
							>
								<motion.div
									className='project-card'
									initial={{ opacity: 0, y: 50 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 1 }}
								>
									<img
										src={projectIcon2}
										alt=''
										width={'500px'}
										height={'300px'}
										className='project-img'
									/>
									<div className='project-text'>
										<div className='project-name roboto-mono'>Barbershop</div>
										<div className='project-description roboto-mono'>
											HTML/CSS, JS, PHP
										</div>
										<div className='show roboto-mono'>View site</div>
									</div>
								</motion.div>
							</a>
							<a
								href='https://ramil453.github.io/balloons/'
								target='_blank'
								rel='noreferrer'
							>
								<motion.div
									className='project-card'
									initial={{ opacity: 0, y: 50 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 1 }}
								>
									<img
										src={projectIcon3}
										alt=''
										width={'500px'}
										height={'300px'}
										className='project-img'
									/>
									<div className='project-text'>
										<div className='project-name roboto-mono'>
											Balloons Tour
										</div>
										<div className='project-description roboto-mono'>
											HTML/CSS
										</div>
										<div className='show roboto-mono'>View site</div>
									</div>
								</motion.div>
							</a>
							<a
								href='https://friendly-toffee-c749aa.netlify.app/'
								target='_blank'
								rel='noreferrer'
							>
								<motion.div
									className='project-card'
									initial={{ opacity: 0, y: 50 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 1 }}
								>
									<img
										src={projectIcon4}
										alt=''
										width={'500px'}
										height={'300px'}
										className='project-img'
									/>
									<div className='project-text'>
										<div className='project-name roboto-mono'>
											Active Capital
										</div>
										<div className='project-description roboto-mono'>
											ReactJS
										</div>
										<div className='show roboto-mono'>View site</div>
									</div>
								</motion.div>
							</a>
						</div>
					</div>

					<div className='footer-section'>
						<motion.div
							className='contact-section'
							initial={{ opacity: 0, x: -100 }}
							whileInView={{ opacity: 1, x: 0 }}
							transition={{ duration: 1 }}
						>
							<div className='title work-title'>Контакты</div>
							<div className='contact-description roboto-mono'>
								Свяжитесь со мной через социальные сети
							</div>
							<div className='contacts'>
								<a
									href='https://t.me/xbsbsygeje'
									target='_blank'
									rel='noreferrer'
								>
									<div className='contact'>
										<img src={tg} alt='' className='tg-icon' />
										<div className='contact-name tg-contact roboto-mono'>
											Телеграм
										</div>
									</div>
								</a>
								<a
									href='https://vk.com/ramai_15'
									target='_blank'
									rel='noreferrer'
								>
									<div className='contact'>
										<img src={vk} alt='' className='vk-icon' />
										<div className='contact-name vk-contact roboto-mono'>
											Вконтакте
										</div>
									</div>
								</a>
							</div>
						</motion.div>

						<motion.div
							className='reviews-section'
							initial={{ opacity: 0, x: 100 }}
							whileInView={{ opacity: 1, x: 0 }}
							transition={{ duration: 1 }}
						>
							{/* <div className='left-review'> */}
							<div className='review left-review'>
								<div className='review-description roboto-mono'>
									С данным фрилансером работали несколько раз. Обращался как по
									вопросам вёрстки, так и по вопросам дизайна (создание макета в
									Figma). Всегда был на связи, оперативно вносил необходимые
									правки. Сотрудничеством остался доволен. Рекомендую
									обращаться!
								</div>
								<div className='author-name'>- Ruslan Islamov</div>
							</div>
							{/* </div> */}

							<div className='right-reviews'>
								<div className='review top-right-review'>
									<div className='review-description roboto-mono'>
										Я очень доволен результатом работы над сайтом для аренды
										автомобилей. Он выглядит великолепно и функционирует
										безупречно. Все мои идеи были реализованы на высшем уровне.
										Рекомендую!
									</div>
									<div className='author-name'>- Artem Kozhevnikov</div>
								</div>
								<div className='review bottom-right-review'>
									<div className='review-description roboto-mono'>
										Я остался в полном восторге от сайта, который вы разработали
										на юридическую тематику. Дизайн лаконичен и удобен, а вся
										информация представлена четко и доступно. Отличная работа,
										благодарю за внимание к деталям!
									</div>
									<div className='author-name'>- Timofey Romanov</div>
								</div>
							</div>
						</motion.div>
					</div>
				</main>
			</div>
		</div>
	)
}

export default App
