// Call this to register your module to main application
var moduleName = 'AndrewEhloOrg.TestD';

if (AppDependencies !== undefined) {
    AppDependencies.push(moduleName);
}

angular.module(moduleName, [])
    .config(['$stateProvider',
        function ($stateProvider) {
            $stateProvider
                .state('workspace.TestDState', {
                    url: '/test-d',
                    templateUrl: '$(Platform)/Scripts/common/templates/home.tpl.html',
                    controller: [
                        'platformWebApp.bladeNavigationService',
                        function (bladeNavigationService) {
                            var newBlade = {
                                id: 'blade1',
                                controller: 'AndrewEhloOrg.TestD.helloWorldController',
                                template: 'Modules/$(AndrewEhloOrg.TestD)/Scripts/blades/hello-world.html',
                                isClosingDisabled: true,
                            };
                            bladeNavigationService.showBlade(newBlade);
                        }
                    ]
                });
        }
    ])
    .run(['platformWebApp.mainMenuService', '$state',
        function (mainMenuService, $state) {
            //Register module in main menu
            var menuItem = {
                path: 'browse/test-d',
                icon: 'fa fa-cube',
                title: 'TestD',
                priority: 100,
                action: function () { $state.go('workspace.TestDState'); },
                permission: 'test-d:access',
            };
            mainMenuService.addMenuItem(menuItem);
        }
    ]);
