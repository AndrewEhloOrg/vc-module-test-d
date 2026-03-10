angular.module('AndrewEhloOrg.TestD')
    .factory('AndrewEhloOrg.TestD.webApi', ['$resource', function ($resource) {
        return $resource('api/test-d');
    }]);
