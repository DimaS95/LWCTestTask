import { LightningElement } from 'lwc';
import getAccountData from '@salesforce/apex/AccountHandler.getAccountData';
import ACC_NAME_FIELD from '@salesforce/schema/Account.Name';
import ACC_TYPE_FIELD from '@salesforce/schema/Account.Type';
import ACC_TYPE_INDUSTRY from '@salesforce/schema/Account.Industry';


export default class AccountList extends LightningElement {
    accounts;
    displayBtnRange = [0, 5];
    appliedFilters = [];
    noAccountsFound = false;
    currentFilters = ['Industry', 'Type'];
    columns = [
        {
            label: 'Name',
            fieldName: ACC_NAME_FIELD.fieldApiName,
        },
        {
            label: 'Type',
            fieldName: ACC_TYPE_FIELD.fieldApiName,
        },
        {
            label: 'Industry',
            fieldName: ACC_TYPE_INDUSTRY.fieldApiName,
        }
    ];

    /**
     * @description sets buttons to display based on current displayable range
     * @param {boolean} isPageChanged - check if page changed to move button display randge
     */
    _setDisplayButtons(isPageChanged) {
        const DISPLAY_BUTTON_LENGTH = 5;

        if (this.allButtons.length > DISPLAY_BUTTON_LENGTH) {
            if (isPageChanged) {
                if (this.currentPage === this.displayBtnRange[1] + 1) {
                    this.displayBtnRange = this.displayBtnRange.map(num => num + DISPLAY_BUTTON_LENGTH);
                } else if (this.currentPage === this.displayBtnRange[0]) {
                    this.displayBtnRange = this.displayBtnRange.map(num => num - DISPLAY_BUTTON_LENGTH);
                }
            }
           
            this.buttons = this.allButtons.slice(this.displayBtnRange[0], this.displayBtnRange[1]);
            this.buttons.push( {
                buttonTitle: '...',
                btnStyle: 'outline-brand'
            });
        } else {
            this.buttons = this.allButtons;
        }

    }

    /**
     * @description making a callout to server to retrieve accounts data
     * @param {boolean} recalculateFilters - flag to indicate if old filters should be overriden
     * @param {boolean} isPageChanged - flag to indicate if button display range should be changed
     */
    async _getDataForAccounts(recalculateFilters, isPageChanged) {
        try {
            const params = {
                name: this.searchName,
                filterData: JSON.parse(JSON.stringify(this.appliedFilters)),
                pageNumber: this.currentPage
            }
            const accountData = await getAccountData(params);

            this.accounts = accountData.accountsPerPage;

            if (this.accounts.length > 0) {
                this.noAccountsFound = false;

                if (recalculateFilters) {
                    this.filterOptions = accountData.targetFilters;
                }

                this.allButtons = Array.from({length: accountData.totalPageCount}, (_, i) => i + 1).map(el => {
                    return {
                        buttonTitle: el,
                        btnStyle: this.currentPage === el ? 'brand' : 'outline-brand'
                    };
                });

                this.isMultiplePages = this.allButtons.length > 1;
            
                if (!this.isPartBtnDisplayed) {
                    this.buttons = this.allButtons;
                } else {
                    this._setDisplayButtons(isPageChanged);
                    this.isNextButtonDisabled = this.currentPage === this.allButtons.length;
                    this.isPreviousButtonDisabled = this.currentPage === 1;
                    console.log(this.buttons);
                }

            } else {
                this.noAccountsFound = true;
                this.allButtons = null;
                this.buttons = null;
            }
        } catch (err) {
           console.log(err);
        }
        
    }

    connectedCallback() {
        this.isPartBtnDisplayed = true;
        this.currentPage = 1;
        this._getDataForAccounts(true);
    }

    
    /**
     * @description search account by name event handler
     * @param {CustomEvent} e - custom event from 'searchinput'
     */
    getAccountByNameHandler(e) {
        this.searchName = e.detail;
        this.currentPage = 1;
        this.displayBtnRange = [0, 5];

        this._getDataForAccounts(false);
    }

    /**
     * @description adding new filter data to array of applied filters
     * @param {Object} filterObject - object contains of filter type and value
     */
    _addFilterValue(filterObject) {
        const duplicateElementIdx = this.appliedFilters.findIndex(filter => {
            return filter.filterType === filterObject.filterType;
        });

        if (duplicateElementIdx > -1) {
            this.appliedFilters[duplicateElementIdx] = filterObject;
        } else {
            this.appliedFilters.push(filterObject);
        }
    }

    /**
     * @description handles filter apply event
     * @param {CustomEvent} e - custom event from 'accountfilter'
     */
    handleAccountFilter(e) {
        this.currentPage = 1;
        this.displayBtnRange = [0, 5];

        this.filterType = e.detail.filterType;
        this.filterValue = e.detail.filterValue;

        if (this.filterValue) {
            this._addFilterValue({
                filterType: e.detail.filterType,
                filterValue: e.detail.filterValue
            });
        } else {
            this.appliedFilters = this.appliedFilters.filter(filterObj => filterObj.filterType !== this.filterType);
        }

        this._getDataForAccounts(false);
    }

    /**
     * @description handle page changing event
     * @param {CustomEvent} e - custom event from 'pagechange'
     */
    handlePageChange(e) {
        if (e.detail === '...') {
            this.isPartBtnDisplayed = false;
        } else {
            this.currentPage = e.detail;
        }
        
        this._getDataForAccounts(false, true);
    }
}