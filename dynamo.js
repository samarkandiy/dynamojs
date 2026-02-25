const dynamo = (() => {
    const components = {};
    const state = {};
    
    const component = (name, template) => {
        components[name] = template;
    };
    
    const init = () => {
        document.addEventListener('click', handleClick);
        document.addEventListener('submit', handleSubmit);
        document.addEventListener('change', handleChange);
    };
    
    const handleClick = (e) => {
        const target = e.target.closest('[dy-get], [dy-post]');
        if (!target) return;
        
        e.preventDefault();
        const url = target.getAttribute('dy-get') || target.getAttribute('dy-post');
        const method = target.hasAttribute('dy-get') ? 'GET' : 'POST';
        const targetSelector = target.getAttribute('dy-target') || 'body';
        const swap = target.getAttribute('dy-swap') || 'innerHTML';
        
        request(url, method, null, targetSelector, swap);
    };
    
    const handleSubmit = (e) => {
        const form = e.target.closest('[dy-post]');
        if (!form) return;
        
        e.preventDefault();
        const url = form.getAttribute('dy-post');
        const targetSelector = form.getAttribute('dy-target') || 'body';
        const swap = form.getAttribute('dy-swap') || 'innerHTML';
        const formData = new FormData(form);
        
        request(url, 'POST', formData, targetSelector, swap);
    };
    
    const handleChange = (e) => {
        const input = e.target.closest('[dy-model]');
        if (!input) return;
        
        const model = input.getAttribute('dy-model');
        state[model] = input.value;
        
        document.querySelectorAll(`[dy-bind="${model}"]`).forEach(el => {
            el.textContent = input.value;
        });
    };
    
    const request = async (url, method, data, targetSelector, swap) => {
        try {
            const options = { method };
            if (data) options.body = data;
            
            const response = await fetch(url, options);
            const html = await response.text();
            
            const target = document.querySelector(targetSelector);
            if (!target) return;
            
            switch(swap) {
                case 'innerHTML':
                    target.innerHTML = html;
                    break;
                case 'outerHTML':
                    target.outerHTML = html;
                    break;
                case 'beforebegin':
                    target.insertAdjacentHTML('beforebegin', html);
                    break;
                case 'afterbegin':
                    target.insertAdjacentHTML('afterbegin', html);
                    break;
                case 'beforeend':
                    target.insertAdjacentHTML('beforeend', html);
                    break;
                case 'afterend':
                    target.insertAdjacentHTML('afterend', html);
                    break;
            }
        } catch (error) {
            console.error('Dynamo request failed:', error);
        }
    };
    
    const page = (selector, template, data) => {
        const element = document.querySelector(selector);
        if (!element) return;
        
        processTemplate(element, template, data);
    };
    
    const render = (selector, data) => {
        const element = document.querySelector(selector);
        if (!element) return;

        let template = element.innerHTML;
        processTemplate(element, template, data);
    };
    
    const processTemplate = (element, template, data) => {
        // Process includes
        template = template.replace(/\{% include (\w+) %\}/g, (match, name) => {
            return components[name] || '';
        });
        
        // Process for loops
        template = template.replace(/\{% for (\w+) in ([\w.]+) %\}([\s\S]*?)\{% endfor %\}/g, (match, item, array, content) => {
            const arr = getNestedValue(data, array) || [];
            return arr.map(val => {
                let itemContent = content;
                // Handle object properties like {{ city.name }}
                itemContent = itemContent.replace(new RegExp(`\\{\\{ ${item}\\.(\\w+) \\}\\}`, 'g'), (m, prop) => {
                    return typeof val === 'object' ? (val[prop] || '') : '';
                });
                // Handle simple values like {{ item }}
                itemContent = itemContent.replace(new RegExp(`\\{\\{ ${item} \\}\\}`, 'g'), val);
                return itemContent;
            }).join('');
        });
        
        // Process if statements
        template = template.replace(/\{% if ([\w.]+) %\}([\s\S]*?)\{% endif %\}/g, (match, condition, content) => {
            return getNestedValue(data, condition) ? content : '';
        });
        
        // Process variables
        template = template.replace(/\{\{ ([\w.]+) \}\}/g, (match, key) => {
            return getNestedValue(data, key) || '';
        });
        
        element.innerHTML = template;
    };

    const getNestedValue = (obj, path) => {
        return path.split('.').reduce((acc, part) => acc && acc[part], obj);
    };
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    return { render, page, component };
})();
