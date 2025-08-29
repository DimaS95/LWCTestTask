public with sharing class CompanyCallout {
    @future(callout=true)
    public static void getCompanyInfo(String companyName) {
        HttpRequest req = new HttpRequest();
        req.setEndpoint('callout:CBOE/company/search?name=' + companyName);
        req.setMethod('GET');
        Http http = new Http();
        HTTPResponse res = http.send(req);

        System.debug(res.getBody());
    }
}