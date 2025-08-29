import { LightningElement, api } from 'lwc';

export default class PaginationButtons extends LightningElement {
    backBtnLabel = '<';
    nextBtnLabel = '>';

    @api
    currentPage;
    @api
    buttons
    @api
    isMultiplePages
    @api
    isNextButtonDisabled
    @api
    isPreviousButtonDisabled
    @api
    isPartBtnDisplayed;

    /**
     * @description fire event to change page number
     * @param {Event} e - onClick event contains page number
     */
    handlePageClick(e) {
        this.dispatchEvent(new CustomEvent('pagechange', {detail: e.target.value}));
    }

    /**
     * @description fire event to change page number to previous page
     */
    handlePreviousPageClick() {
        this.dispatchEvent(new CustomEvent('pagechange', {detail: this.currentPage - 1}));
    }

    /**
     * @description fire event to change page number to next page
     */
    handleNextPageClick() {
        this.dispatchEvent(new CustomEvent('pagechange', {detail: this.currentPage + 1}));
    }
}
    