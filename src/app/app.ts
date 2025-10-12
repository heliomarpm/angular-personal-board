import { DatePipe } from "@angular/common";
import { Component, type OnInit, signal } from "@angular/core";
import { RouterOutlet } from "@angular/router";

import { Notification, Tabs } from "./shared/components";

@Component({
	selector: "app-root",
	imports: [RouterOutlet, DatePipe, Tabs, Notification],
	templateUrl: "./app.html",
	styleUrl: "./app.scss",
	// animations: [
	// 	trigger('routeAnim', [
	// 		transition(':increment', [
	// 			style({
	// 				position: 'relative',
	// 				overflow: 'hidden'
	// 			}),

	// 			query(':enter, :leave', [
	// 				baseStyles
	// 			], { optional: true }),

	// 			// query(':enter', [
	// 			//   style({ opacity: 0 })
	// 			// ], { optional: true }),

	// 			group([
	// 				query(':leave', [
	// 					animate('200ms ease-in', style({
	// 						opacity: 0,
	// 						transform: 'translateX(-50px)'
	// 					}))
	// 				], { optional: true }),

	// 				query(':enter', [
	// 					style({
	// 						transform: 'translateX(50px)',
	// 						opacity: 0
	// 					}),
	// 					animate('250ms 120ms ease-out', style({
	// 						opacity: 1,
	// 						transform: 'translateX(0)'
	// 					}))
	// 				], { optional: true })
	// 			])

	// 		]),

	// 		transition(':decrement', [
	// 			style({
	// 				position: 'relative',
	// 				overflow: 'hidden'
	// 			}),

	// 			query(':enter, :leave', [
	// 				baseStyles
	// 			], { optional: true }),

	// 			// query(':enter', [
	// 			//   style({ opacity: 0 })
	// 			// ], { optional: true }),

	// 			group([
	// 				query(':leave', [
	// 					animate('200ms ease-in', style({
	// 						opacity: 0,
	// 						transform: 'translateX(50px)'
	// 					}))
	// 				], { optional: true }),

	// 				query(':enter', [
	// 					style({
	// 						transform: 'translateX(-50px)',
	// 						opacity: 0
	// 					}),
	// 					animate('250ms 120ms ease-out', style({
	// 						opacity: 1,
	// 						transform: 'translateX(0)'
	// 					}))
	// 				], { optional: true })
	// 			])

	// 		]),

	// 		transition('* => secondary', [
	// 			style({
	// 				position: 'relative',
	// 				// overflow: 'hidden'
	// 			}),

	// 			query(':enter, :leave', [
	// 				baseStyles
	// 			], { optional: true }),

	// 			group([
	// 				query(':leave', [
	// 					animate('200ms ease-in', style({
	// 						opacity: 0,
	// 						transform: 'scale(0.8)'
	// 					}))
	// 				], { optional: true }),

	// 				query(':enter', [
	// 					style({
	// 						transform: 'scale(1.2)',
	// 						opacity: 0
	// 					}),
	// 					animate('250ms 120ms ease-out', style({
	// 						opacity: 1,
	// 						transform: 'scale(1)'
	// 					}))
	// 				], { optional: true })
	// 			])
	// 		]),

	// 		transition('secondary => *', [
	// 			style({
	// 				position: 'relative',
	// 				// overflow: 'hidden'
	// 			}),

	// 			query(':enter, :leave', [
	// 				baseStyles
	// 			], { optional: true }),

	// 			group([
	// 				query(':leave', [
	// 					animate('200ms ease-in', style({
	// 						opacity: 0,
	// 						transform: 'scale(1.25)'
	// 					}))
	// 				], { optional: true }),

	// 				query(':enter', [
	// 					style({
	// 						transform: 'scale(0.8)',
	// 						opacity: 0
	// 					}),
	// 					animate('250ms 120ms ease-out', style({
	// 						opacity: 1,
	// 						transform: 'scale(1)'
	// 					}))
	// 				], { optional: true })
	// 			])
	// 		])

	// 	]),

	// 	trigger('bgAnim', [
	// 		transition(':leave', [
	// 			animate(1000, style({
	// 				opacity: 0
	// 			}))
	// 		])
	// 	]),

	// 	trigger('fadeAnim', [
	// 		transition(':enter', [
	// 			style({ opacity: 0 }),
	// 			animate(250, style({
	// 				opacity: 1
	// 			}))
	// 		]),

	// 		transition(':leave', [
	// 			animate(250, style({ opacity: 0 }))
	// 		])
	// 	])
	// ]
})
export class App implements OnInit {
	protected readonly dateTime = signal(new Date());

	// backgrounds: string[] = [
	// 	'https://images.unsplash.com/photo-1434907652076-85f8401482c3?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1920'
	// ]

	// loadingBGImage: boolean

	ngOnInit() {
		setInterval(() => {
			this.dateTime.set(new Date());
		}, 1000);
	}


	async changeBackground(): Promise<void> {
		// const randomColor = Math.floor(Math.random() * 16777215).toString(16);
		// document.body.style.background = `#${randomColor}`;

		const response = await fetch("https://source.unsplash.com/random/1920x1080/?nature,water", {
			method: "HEAD"
		});

		if (response.ok) {
			document.body.style.backgroundImage = `url(${response.url})`;
		}
	}

	// prepareRoute(outlet: RouterOutlet) {
	// 	if (outlet.isActivated) {
	// 		const tab = outlet.activatedRouteData['tab']
	// 		if (!tab) return 'secondary'
	// 		return tab
	// 	}
	// }

	// async changeBGImage() {
	// 	this.loadingBGImage = true

	// 	const result = await fetch('https://source.unsplash.com/random/1920x1080', {
	// 		method: 'HEAD'
	// 	})

	// 	const alreadyGot = this.backgrounds.includes(result.url)
	// 	if (alreadyGot) {
	// 		// this is the same image as we currently have, so re-run the function
	// 		return this.changeBGImage()
	// 	}

	// 	this.backgrounds.push(result.url)
	// }

	// onBGImageLoad(imgEvent: Event) {
	// 	// BG image has loaded, now remove the old BG image from the backgrounds array
	// 	const imgElement = imgEvent.target as HTMLImageElement
	// 	const src = imgElement.src
	// 	this.backgrounds = this.backgrounds.filter(b => b === src)

	// 	this.loadingBGImage = false
	// }
}
