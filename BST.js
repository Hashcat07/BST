import { mergeSort } from "./mergeSort.js"
class node{
    constructor(data){
        this.data=data
        this.leftNode=null
        this.rightNode=null
    }
}

class Tree{
    constructor(array=[]){
        this.root=this.buildTree(array)
    }

    buildTree(array){
        let set=new Set(array)
        let arr=[...set]
        let sortedArray=mergeSort(arr)
        return this.buildTreeRecur(0,sortedArray,sortedArray.length-1)
    }
    buildTreeRecur(start,arr,end){
        if(start>end)return null

        let mid=Math.floor((start+end)/2)
        
        let root=new node(arr[mid])

        root.leftNode=this.buildTreeRecur(start,arr,mid-1)
        root.rightNode=this.buildTreeRecur(mid+1,arr,arr.length-1)

        return root
    }
    insert(value){
        if(this.root===null){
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
    deleteItem(root=this.root,value){
        if(root===null)
            return null
        if(root.data<value)
            root.rightNode=this.deleteItem(root.rightNode,value)
        else if(root.data>value)
            root.leftNode=this.deleteItem(root.leftNode,value)
        else{
            if(root.leftNode===null)return root.rightNode
            if(root.rightNode===null)return root.leftNode
            if(root.leftNode&&root.rightNode)
            {
                let succ=this.finsSucc(root)
                root.data=succ.data
                root.rightNode=this.deleteItem(root.rightNode,root.data)
            }}
        return root
    }
    finsSucc(node){
        let curr=node.rightNode
        while(curr&&curr.leftNode!=null)
            curr=curr.leftNode
        return curr
    }
    find(value){
        if(this.root===null)return null
        if(this.root.data===value)return this.root
        let curr=this.root
        while(curr!=null){
            if(curr.data===value)return curr
            if(curr.data<value)
                curr=curr.rightNode
            else
                curr=curr.leftNode
        }
        return null
    }
    levelOrderForEach(callback){
        if(typeof callback!=='function')throw new Error('Callback Expected')
        let queue=[]
        if(this.root===null)return null
        if(this.root)queue.push(this.root)
        
        while(queue.length!=0){
            callback(queue[0])
            if(queue[0].leftNode!==null)queue.push(queue[0].leftNode)
            if(queue[0].rightNode!==null)queue.push(queue[0].rightNode)
            queue.shift()
        }
        
    }   
    inOrderForEach(callback,node=this.root){
        if(typeof callback !=='function')throw new Error('Callback Expected')
        if(node===null)return
        this.inOrderForEach(callback,node.leftNode)
        callback(node.data)
        this.inOrderForEach(callback,node.rightNode)    
    }
    preOrderForEach(callback,node=this.root){
        if(typeof callback !=='function')throw new Error('Callback Expected')
        if(node===null)return
        callback(node.data)
        this.preOrderForEach(callback,node.leftNode)
        this.preOrderForEach(callback,node.rightNode)    
    }
    postOrderForEach(callback,node=this.root){
        if(typeof callback !=='function')throw new Error('Callback Expected')
        if(node===null)return
        this.postOrderForEach(callback,node.leftNode)
        this.postOrderForEach(callback,node.rightNode)
        callback(node.data)
    }
    height(value){
        let node=this.find(value)
        if(!node)return null
        function nodeHeight(node){
            if(node===null)return -1
            let leftSide=nodeHeight(node.leftNode)
            let rightSide=nodeHeight(node.rightNode)
            return Math.max(leftSide,rightSide)+1
        }
        return nodeHeight(node)
    }
    depth(value){
        let node=this.find(value)
        if(!node)return null
        let curr=this.root
        let depth=0
        while(curr!=null)
        {
            if(curr.data===node.data)return depth
            if(curr.data<node.data)
                curr=curr.rightNode
            else
                curr=curr.leftNode
            depth++
        }
        return depth
    }
    isBalanced(node=this.root){
        if(node===null)return true

        if(!this.isBalanced(node.leftNode)||!this.isBalanced(node.rightNode))return false
        let rightHeight=this.height(node.rightNode)
        let leftHeight=this.height(node.leftNode)
        let balanceFactor=leftHeight-rightHeight
        if(Math.abs(balanceFactor)>1)
            return false
        return true
    }
    rebalance(){
        let newArr=[]
        this.inOrderForEach((value)=>{
            newArr.push(value)
        })
        console.log(newArr)
        this.root=this.buildTree(newArr)
    }
}