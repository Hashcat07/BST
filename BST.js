import { mergeSort } from "./mergeSort.js"
class node{
    constructor(data){
        this.data=data
        this.leftNode=null
        this.rightNode=null
        this.mergeSort=new mergeSort()
    }
}

class Tree{
    constructor(array=[]){
        // this.array=[]
        this.root=this.buildTree(array)
    }

    buildTree(array){
        let array=mergeSort(array)
        this.buildTreeRecur(array)
    }
    buildTreeRecur(start,arr,end){
        if(start>end)return null

        let mid=(end-start)/2
        
        let root=new node(arr[mid])

        root.leftNode=this.buildTreeRecur(0,arr,mid-1)
        root.rightNode=this.buildTreeRecur(mid+1,arr,arr.length-1)

        return root
    }
    insert(value){

    }
    deleteItem(){

    }
    find(value){

    }
    levelOrderForEach(callback){

    }
    inOrderForEach(callback){

    }
    preorderForEach(callback){

    }
    postOrderForEach(callback){

    }
    height(value){

    }
    depth(vaule){

    }
    isBalanced(){

    }
    rebalance(){
        
    }
}
