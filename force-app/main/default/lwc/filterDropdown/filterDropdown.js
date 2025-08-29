import { LightningElement, api } from 'lwc';
//import filterAccounts from '@salesforce/apex/AccountHandler.getFilteredAccounts';

export default class FilterDropdown extends LightningElement {
    currentFilterOptions;
    label;
    _filterOptions;

    @api
    filterType;
    @api
    filterValue

    @api
    set filterOptions(value) {
        if (value && value[this.filterType]) {
            this._filterOptions = value;
            this.currentFilterOptions = this._convertFilterOptions(value[this.filterType]);
            this.label = `Filter By ${this.filterType}`;
        }
    }
    get filterOptions() {
        return this._filterOptions;
    }

    get hasOptions() {
        return this.currentFilterOptions && this.currentFilterOptions.length > 1;
    }

    /**
     * @description prepare filter options for markup
     * @param {Array} optionsArr - filter data
     * @returns {Array} - ready-to-render filter options
     */
    _convertFilterOptions(optionsArr) {
        const resultFilters = optionsArr.map(option => {
            return {label: option, value: option};
        });

        resultFilters.unshift({label: 'No Filter', value: ''});

        return resultFilters;
    }

    /**
     * @description handle change on fiter and fire event to parent component
     * @param {Event} e - onChange event from filter dropdown
     */
    handleAccountFilter(e) {
        this.dispatchEvent(new CustomEvent('accountfilter', {detail: {filterType: this.filterType, filterValue: e.target.value}}));
    }
}