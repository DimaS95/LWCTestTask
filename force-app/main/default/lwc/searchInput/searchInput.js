import { LightningElement, api } from 'lwc';

export default class SearchInput extends LightningElement {
    @api
    searchName = '';

    /**
     * @description handle change on fiter and fire event to parent component
     * @param {Event} e - onInput event from search field
     */
    onSearchPhraseChange(e) {
        this.dispatchEvent(new CustomEvent('searchinput', {detail: e.target.value}))
    }
}