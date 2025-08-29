public with sharing class AccountHandler {
    private static final Integer RECORDS_PER_PAGE = 25;

    private static List<Account> getTargetAccounts(String name, List<AccountFilterDataWrapper> filterData) {
        String baseQuery = 'SELECT Name, Type, Industry FROM Account ';

        if (String.isNotBlank(name)) {
            String condition = name + '%';
            baseQuery += 'WHERE Name LIKE ' + '\'' + condition + '\'';
        }

        if (filterData.size() > 0) {
            String operator = '';
            for (Integer i = 0; i < filterData.size(); i++) {
                if (i == 0) {
                    operator = String.isNotBlank(name) ? ' AND ' : ' WHERE ';
                } else {
                    operator = ' AND ';
                }
        
                baseQuery += operator + filterData[i].filterType + ' = ' + '\'' + filterData[i].filterValue + '\'';
            }
        }

        return Database.query(baseQuery);
    }

    private static Map<String, List<String>> getFilterValues(List<Account> targetAccounts) {
        Map<String, List<String>> filtersMap = new Map<String, List<String>>();
        List<String> typeValues = new List<String>();
        List<String> industryValues = new List<String>();

        for (Account account : targetAccounts) {
            if (account.Type != null && typeValues.indexOf(account.Type) == -1) {
                typeValues.add(account.Type);
            }

            if (account.Industry != null && industryValues.indexOf(account.Industry) == -1) {
                industryValues.add(account.Industry);
            }
        }

        filtersMap.put('Type', typeValues);
        filtersMap.put('Industry', industryValues);

        return filtersMap;
    }

    private static List<Account> getAccountsPerPage(List<Account> targetAccounts, Integer pageNumber) {
        List<Account> targetPageAccounts = new List<Account>();

        Integer startIdx = (RECORDS_PER_PAGE * pageNumber) - RECORDS_PER_PAGE;
        Integer endIdx = RECORDS_PER_PAGE * pageNumber > targetAccounts.size() ? targetAccounts.size() : RECORDS_PER_PAGE * pageNumber;

        for (Integer i = startIdx; i < endIdx; i++) {
            targetPageAccounts.add(targetAccounts[i]);
        }

        return targetPageAccounts;
    }

    @AuraEnabled
    public static AccountDataWrapper getAccountData(String name, List<AccountFilterDataWrapper> filterData, Integer pageNumber){
        AccountDataWrapper accountData = new AccountDataWrapper();

        try {
            List<Account> targetAccounts = getTargetAccounts(name, filterData);

            accountData.totalPageCount = (Integer) Math.ceil((Double) targetAccounts.size() / (Double)RECORDS_PER_PAGE);
            accountData.targetFilters = getFilterValues(targetAccounts);
            accountData.accountsPerPage = getAccountsPerPage(targetAccounts, pageNumber);

        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }

        return accountData;
    }
}