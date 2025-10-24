sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Sorter"
],
    function (Controller) {
        "use strict";

        return Controller.extend("deltalight.com.navigateodata.controller.First", {
            onInit: function () {

            },

            onSearchEmp(oEvent) {

                var sValue = oEvent.getParameter("newValue");
                var aFilter = [];
                //debugger;
                if (sValue !== "") {

                    var oFilter = new Filter("Prdname", FilterOperator.Contains, sValue);

                    aFilter.push(oFilter);
                }

                this.getView().byId("_IDGenList").getBinding("items").filter(aFilter);

            },

            sortAsc() {

                var oSorter = new Sorter("empname", false);
                this.getView().byId("_IDGenList").getBinding("items").sort(oSorter);

            },

            sortDesc() {

                var oSorter = new Sorter("empname", true);
                this.getView().byId("_IDGenList").getBinding("items").sort(oSorter);

            },

            onSelEmp(oEvent) {

                var oEmpId = oEvent.getParameter("listItem").getBindingContext().getProperty("Prdid");

                this.getOwnerComponent().getRouter().navTo("RouteSecond", {
                    prdid: oEmpId
                });
            },

            onCreate() {

                this.getOwnerComponent().getRouter().navTo("RouteThird");
            }

        });
    });
