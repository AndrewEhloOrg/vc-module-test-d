angular.module('AndrewEhloOrg.TestD')
    .controller('AndrewEhloOrg.TestD.helloWorldController', ['$scope', 'AndrewEhloOrg.TestD.webApi', function ($scope, api) {
        var blade = $scope.blade;
        blade.title = 'TestD';

        blade.refresh = function () {
            api.get(function (data) {
                blade.title = 'TestD.blades.hello-world.title';
                blade.data = data.result;
                blade.isLoading = false;
            });
        };

        blade.refresh();
    }]);
