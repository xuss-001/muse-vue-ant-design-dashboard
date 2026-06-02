// Click away event directive
// Credits : https://medium.com/@Taha_Shashtari/an-easy-way-to-detect-clicks-outside-an-element-in-vue-1b51d43ff634 
import Vue from 'vue'

const handlers = new WeakMap()

Vue.directive('click-away', {
	bind (el, binding, vnode) {
		const handleOutsideClick = (e) => {
			e.stopPropagation()
			const { handler, exclude = [] } = binding.value
			let clickedOnExcludedEl = false
			
			exclude.forEach(refName => {
				if (!clickedOnExcludedEl) {
					const excludedEl = vnode.parent.context.$refs[refName]
					if (excludedEl) {
						clickedOnExcludedEl = excludedEl.$el.contains(e.target)
					}
				}
			})
			
			if (!el.contains(e.target) && !clickedOnExcludedEl) {
				vnode.context[handler]()
			}
		}
		
		handlers.set(el, handleOutsideClick)
		
		document.addEventListener('click', handleOutsideClick)
		document.addEventListener('touchstart', handleOutsideClick)
	},
	unbind (el) {
		const handleOutsideClick = handlers.get(el)
		
		if (handleOutsideClick) {
			document.removeEventListener('click', handleOutsideClick)
			document.removeEventListener('touchstart', handleOutsideClick)
			handlers.delete(el)
		}
	}
}) ;
