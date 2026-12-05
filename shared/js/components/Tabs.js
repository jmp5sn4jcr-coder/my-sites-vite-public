export default class Tabs {
    constructor({tabSelector, visibleClass = 'block', hiddenClass = 'hidden', initialCurrentIndex = 0} = {}) {
        this._tabs = Array.from(document.querySelectorAll(tabSelector)); 
        this._lastIndex = this._tabs.length - 1;
        this._currentIndex = initialCurrentIndex;
        this._visibleClass = visibleClass;
        this._hiddenClass = hiddenClass;
        
        this.setVisible(this._currentIndex);
    }

    setVisible(index) {
        if (index < 0 || index > this._lastIndex) return;
        
        this._tabs.forEach((tab, i) => {
            const isVisible = i === index;
            tab.classList.toggle(this._hiddenClass, !isVisible);
            tab.classList.toggle(this._visibleClass, isVisible);
        });
        
        this._currentIndex = index;
    }

    setLastVisible() {
        this.setVisible(this._lastIndex);
    }
}