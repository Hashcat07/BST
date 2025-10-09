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
        if(this.root.null){
            this.root=new node(value)
        return
    }
        if(this.root.data===value)
            return null
        let parent
        let curr=this.root
        while(curr!=null){
            parent=curr
            if(curr.data===value)
                return null
            if(curr.data<value){
                curr=curr.rightNode
                continue}
            curr=curr.leftNode
        }
        if(parent.data<value)
            parent.rightNode=new node(value)
        else
            parent.leftNode=new node(value)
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
