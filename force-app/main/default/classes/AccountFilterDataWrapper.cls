public with sharing class AccountFilterDataWrapper {
    @AuraEnabled public String filterType { get; set; }
    @AuraEnabled public String filterValue { get; set; }
}