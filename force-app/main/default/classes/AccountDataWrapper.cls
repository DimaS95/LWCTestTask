public with sharing class AccountDataWrapper {
    @AuraEnabled
    public Integer totalPageCount;
    @AuraEnabled
    public List<Account> accountsPerPage;
    @AuraEnabled
    public Map<String, List<String>> targetFilters;

    public AccountDataWrapper() {}

    public AccountDataWrapper(Integer totalPageCount, List<Account> accountsPerPage, Map<String, List<String>> targetFilters) {
        this.totalPageCount = totalPageCount;
        this.accountsPerPage = accountsPerPage;
        this.targetFilters = targetFilters;
    }
}